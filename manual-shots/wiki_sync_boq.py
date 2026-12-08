# Publish / refresh the BOQ manual pages on the EMG wiki (mbxportal, company 4).
# Run:  docker cp /root/emg-o-portal/manual-shots/boq mbx-client-portal:/tmp/boqman
#       docker cp /root/emg-o-portal/manual-drafts/boq mbx-client-portal:/tmp/boqman/pages
#       /root/bin/mbx-odoo mbx-client-portal mbxportal < wiki_sync_boq.py      (backup mbxportal first: /root/bin/mbx-backup mbxportal)
# MODE 'all'    = create/update category tree, pages (from pages/*.md) and images
# MODE 'images' = only re-upload img/*.png into the existing attachments (page body untouched; image id stays the same)
# Image convention: markdown `![alt](img/NAME.png)` + `<!-- shot:NAME -->` below it; attachment is named `shot-NAME.png` on the page.
import base64, glob, os, re

MODE = 'all'
COMPANY = 4
BASE = '/tmp/boqman2'
Cat = env['mx.wiki.category'].sudo().with_context(active_test=False)
Page = env['mx.wiki.page'].sudo()
Att = env['ir.attachment'].sudo()
Tag = env['mx.wiki.tag'].sudo()


def cat(name, parent, seq):
    c = Cat.search([('company_id', '=', COMPANY), ('parent_id', '=', parent), ('name', '=', name)], limit=1)
    if not c:
        c = Cat.create({'name': name, 'parent_id': parent, 'company_id': COMPANY, 'sequence': seq})
    return c


def tag(name):
    t = Tag.search([('company_id', '=', COMPANY), ('name', '=', name)], limit=1)
    return t or Tag.create({'name': name, 'company_id': COMPANY})


def upload(page, shot):
    path = '%s/img/%s.png' % (BASE, shot)
    name = 'shot-%s.png' % shot
    data = base64.b64encode(open(path, 'rb').read())
    a = Att.search([('res_model', '=', 'mx.wiki.page'), ('res_id', '=', page.id), ('name', '=', name)], limit=1)
    if a:
        a.write({'datas': data})
    else:
        a = Att.create({'name': name, 'res_model': 'mx.wiki.page', 'res_id': page.id, 'datas': data,
                        'mimetype': 'image/png', 'public': True, 'type': 'binary'})
    return a


files = sorted(glob.glob(BASE + '/pages/BOQ-*.md'))
tree = None
if MODE == 'all':
    root = Cat.search([('company_id', '=', COMPANY), ('name', '=', '03-Project'), ('parent_id', '=', False)], limit=1)
    assert root, '03-Project not found'
    manual = cat('คู่มือการใช้งาน', root.id, 5)
    lines = ['0 เริ่มต้นและแนวคิด', '1 สายขาย', '2 สายซื้อ', '3 สายคลัง (Inventory & Stock)', '4 สายผลิต', '5 สายบัญชี',
             '6 บริหารและตั้งค่า']
    cats = {n: cat(n, manual.id, (i + 1) * 10) for i, n in enumerate(lines)}
    sale = cats['1 สายขาย']
    ok_tag = tag('ตรงระบบ'); tag('รอตรวจ'); tag('ล้าสมัย')

    # pass 1: create/find pages so links between them can use ids
    pages = {}
    for i, f in enumerate(files):
        text = open(f, encoding='utf-8').read()
        title = re.match(r'# (.+)', text).group(1).strip()
        key = re.match(r'.*/(BOQ-\d)', f).group(1)
        pg = Page.search([('company_id', '=', COMPANY), ('name', '=', title)], limit=1)
        if not pg:
            pg = Page.create({'name': title, 'category_id': sale.id, 'sequence': (i + 1) * 10, 'body': 'x', 'company_id': COMPANY})
        pages[key] = (pg, text, f)
    # pass 2: render body
    for key, (pg, text, f) in pages.items():
        body = re.sub(r'^# .+\n', '', text, count=1)
        for k2, (p2, _t, f2) in pages.items():
            link = '/my/client-portal/wiki/%d' % p2.id
            body = body.replace('(%s)' % os.path.basename(f2), '(%s)' % link)
            body = re.sub(r'\[%s\](?!\()' % re.escape(k2), '[%s](%s)' % (k2, link), body)
        def setpg(n):
            return Page.search([('company_id', '=', COMPANY), ('name', '=like', 'SET-%d %%' % n)], limit=1)
        s1, s2 = setpg(1), setpg(2)
        if s1:
            body = re.sub(r'\[สาย 6 ตั้งสินค้าค่าแรง/วัสดุ\]', '[SET-1 ตั้งสินค้าค่าแรง/วัสดุสำหรับ BOQ](/my/client-portal/wiki/%d)' % s1.id, body)
        else:
            body = re.sub(r'\[สาย 6 ตั้งสินค้าค่าแรง/วัสดุ\]', 'หน้า "ตั้งสินค้าค่าแรง/วัสดุ" ในสาย 6 (กำลังเขียน)', body)
        if s2:
            body = re.sub(r'\n?\(ดูหน้าตั้งค่าในสาย 6\)', ' (ดู [SET-2 ผู้ลงนามและผู้อนุมัติราคา](/my/client-portal/wiki/%d))' % s2.id, body)
        else:
            body = re.sub(r'\n?\(ดูหน้าตั้งค่าในสาย 6\)', ' (ดูหน้าตั้งค่าในสาย 6 — กำลังเขียน)', body)
        for shot in re.findall(r'!\[[^\]]*\]\(img/([\w-]+)\.png\)', body):
            a = upload(pg, shot)
            body = body.replace('(img/%s.png)' % shot, '(/web/image/%d)' % a.id)
        assert 'img/' not in body, 'unresolved image in ' + key
        pg.write({'body': body, 'tag_ids': [(6, 0, [ok_tag.id])], 'is_internal': False})
        print('PAGE', key, pg.id, pg.name, 'len', len(body))
else:
    for a in Att.search([('res_model', '=', 'mx.wiki.page'), ('name', '=like', 'shot-%.png')]):
        shot = a.name[5:-4]
        if os.path.exists('%s/img/%s.png' % (BASE, shot)):
            upload(Page.browse(a.res_id), shot); print('IMG', a.id, shot)
env.cr.commit()
print('COMMITTED')
