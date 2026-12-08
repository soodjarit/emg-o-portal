# Publish / refresh the line-6 SETUP manual pages (SET-*.md) on the EMG wiki (mbxportal, company 4).
# Run:  docker cp /root/emg-o-portal/manual-shots/setup mbx-client-portal:/tmp/setupman
#       docker cp /root/emg-o-portal/manual-drafts/setup mbx-client-portal:/tmp/setupman/pages
#       /root/bin/mbx-odoo mbx-client-portal mbxportal < wiki_sync_setup.py      (backup mbxportal first: /root/bin/mbx-backup mbxportal)
# MODE 'all' = create/update pages + images, 'images' = only re-upload img/*.png (body untouched).
# Links: `](BOQ-1)` / `](SET-2)` become /my/client-portal/wiki/<id> (pages found by title prefix, company 4).
import base64, glob, os, re

MODE = 'all'
COMPANY = 4
BASE = '/tmp/pm47'
CATEGORY = '6 บริหารและตั้งค่า'
Cat = env['mx.wiki.category'].sudo().with_context(active_test=False)
Page = env['mx.wiki.page'].sudo()
Att = env['ir.attachment'].sudo()
Tag = env['mx.wiki.tag'].sudo()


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


def find_by_key(key):
    return Page.search([('company_id', '=', COMPANY), ('name', '=like', key + ' %')], limit=1)


if MODE == 'all':
    LINECAT = {'0': '0 เริ่มต้นและแนวคิด', '1': '1 สายขาย', '2': '2 สายซื้อ', '3': '3 สายคลัง (Inventory & Stock)', '4': '4 สายผลิต', '5': '5 สายบัญชี', '6': '6 บริหารและตั้งค่า'}
    def tg(n):
        t = Tag.search([('company_id', '=', COMPANY), ('name', '=', n)], limit=1)
        assert t, n
        return t
    pages = {}
    for i, f in enumerate(sorted(glob.glob(BASE + '/pages/*-[0-9]*-*.md'))):
        text = open(f, encoding='utf-8').read()
        title = re.match(r'# (.+)', text).group(1).strip()
        key = re.match(r'.*/([A-Z]+-\d+)-', f).group(1)
        line = re.search(r'\*\*สายงาน:\*\* (\d)', text).group(1)
        cat = Cat.search([('company_id', '=', COMPANY), ('name', '=', LINECAT[line])], limit=1)
        assert cat, 'category not found'
        status = 'รอตรวจ' if '`รอตรวจ`' in text.split('\n')[1] else 'ตรงระบบ'
        pg = Page.search([('company_id', '=', COMPANY), ('name', '=', title)], limit=1)
        if pg:
            pg.write({'category_id': cat.id, **({'sequence': 1} if key.endswith('-0') else {})})
        else:
            pg = Page.create({'name': title, 'category_id': cat.id, 'sequence': 1 if key.endswith('-0') else (5 if key.startswith('SELL') else (i + 1) * 10), 'body': 'x', 'company_id': COMPANY})
        pages[key] = (pg, text, status, cat)
    for key, (pg, text, status, cat) in pages.items():
        body = re.sub(r'^# .+\n', '', text, count=1)
        for k in set(re.findall(r'\]\(([A-Z]+-\d+)\)', body)):
            target = pages[k][0] if k in pages else find_by_key(k)
            assert target, 'link target missing: ' + k
            body = body.replace('](%s)' % k, '](/my/client-portal/wiki/%d)' % target.id)
        for k in set(re.findall(r'click \w+ "([A-Z]+-\d+)"', body)):
            target = pages[k][0] if k in pages else find_by_key(k)
            assert target, 'click target missing: ' + k
            body = body.replace('"%s"' % k, '"/my/client-portal/wiki/%d"' % target.id)
        body = body.replace('ดูรายละเอียดได้ที่หน้าผลิตและบัญชีต้นทุน (กำลังเขียน)', 'ดูรายละเอียดได้ที่หน้าผลิตและบัญชีต้นทุน (สายผลิต/สายบัญชี กำลังเขียน)')
        for shot in re.findall(r'!\[[^\]]*\]\(img/([\w-]+)\.png\)', body):
            a = upload(pg, shot)
            body = body.replace('(img/%s.png)' % shot, '(/web/image/%d)' % a.id)
        assert 'img/' not in body and not re.search(r'\]\([A-Z]+-\d\)|click \w+ "[A-Z]+-\d"', body), 'unresolved in ' + key
        pg.write({'body': body, 'tag_ids': [(6, 0, [tg(status).id])], 'is_internal': False})
        print('PAGE', key, pg.id, pg.name, 'len', len(body))
else:
    for a in Att.search([('res_model', '=', 'mx.wiki.page'), ('name', '=like', 'shot-%.png')]):
        shot = a.name[5:-4]
        if os.path.exists('%s/img/%s.png' % (BASE, shot)):
            upload(Page.browse(a.res_id), shot); print('IMG', a.id, shot)
env.cr.commit()
print('COMMITTED')
