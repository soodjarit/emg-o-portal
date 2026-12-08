# INV-0 ภาพรวมสายคลัง (Flow)
> **สายงาน:** 3 คลัง · **ตรวจกับ:** stone_slab_inventory 19.0.2.109.107 · **ตรวจเมื่อ:** 7 ธ.ค. 2569 บน eg-tst · **สถานะ:** `รอตรวจ` (ขั้นในแผนภาพตรวจโดยรันจริงแล้วทุกขั้น)
> **ใครใช้:** ฝ่ายคลัง และทุกคนที่อยากรู้ว่าของเข้าออกคลังหินผ่านที่ไหนบ้าง

**คลิกที่กล่องเพื่อเปิดหน้ารายละเอียด** กล่องเส้นประคือขั้นของสายอื่นหรือขั้นที่ยังไม่มีหน้า

```mermaid
flowchart LR
    subgraph IN["ของเข้า"]
        A["<b>รับ Block</b><br/>วัดขนาดทุกก้อน"]
        B["<b>รับ Slab สำเร็จรูป</b><br/>กรอกขนาดทีละแผ่น"]
        I["<b>รับ FG สำเร็จรูป</b><br/>กรอกกว้าง ยาว จำนวนชิ้น"]
    end
    subgraph STORE["ในคลัง"]
        C["<b>Stone Available</b><br/>Block และ Slab"]
        D["<b>Stone FG</b><br/>FG พร้อมส่ง"]
        E["<b>ย้ายตำแหน่ง · นับสต็อก</b>"]
    end
    subgraph OUT["ของออก"]
        F["<b>ส่งของให้ลูกค้า</b><br/>สแกน Serial · ยืนยัน"]
        G["<b>ส่งบางส่วน · รับคืน</b><br/>Backorder / Return"]
        H["<b>รับ Slab คืน</b><br/>Returned - Inspect · ตรวจสภาพ"]
    end
    A --> C
    B -.-> C
    I --> D
    G -.-> H
    H -->|"ตรวจแล้ว"| C
    C -->|"ตัด / ผลิต"| D
    C --> F
    D --> F
    F -.-> G
    C <--> E
    classDef use fill:#2b2b2d,stroke:#2b2b2d,color:#F6F4EF
    classDef later fill:#fff,stroke:#999,color:#555,stroke-dasharray:4 3
    class A,B,C,D,E,F,G,H,I use
    style IN fill:#FFF3DC,stroke:#FFBD59,stroke-width:2px
    style STORE fill:#F6F4EF,stroke:#2b2b2d
    style OUT fill:#fff,stroke:#bbb
    click A "BUY-1" "ซื้อ Block และรับเข้าคลัง"
    click B "BUY-3" "ซื้อ Slab สำเร็จรูป"
    click G "INV-2" "ส่งบางส่วนและรับคืน"
    click C "MFG-2" "ตัด Block เป็น Slab"
    click D "MFG-1" "ผลิต FG จาก Slab"
    click F "INV-1" "ส่งของให้ลูกค้า"
    click E "INV-5" "ย้ายตำแหน่งและนับสต็อก"
    click H "INV-4" "รับ Slab คืนและตรวจสภาพ"
    click I "BUY-4" "ซื้อ FG สำเร็จรูป"
```

## ตารางขั้นตอน
| ขั้น | ทำอะไร | หน้ารายละเอียด | ใครกด |
|---|---|---|---|
| 1 | รับ Block จากใบสั่งซื้อ วัดขนาดและยืนยัน | [BUY-1](BUY-1) | คลัง |
| 2 | Block ถูกตัดเป็น Slab ที่ Stone Available | [MFG-2](MFG-2) | ฝ่ายผลิต |
| 3 | Slab ถูกผลิตเป็น FG ที่ Stone FG | [MFG-1](MFG-1) | ฝ่ายผลิต |
| 4 | ส่งของให้ลูกค้า สแกน Serial (Slab จาก Block) แล้วยืนยัน | [INV-1](INV-1) | คลัง |
| 5 | รับ Slab สำเร็จรูป กรอกขนาดแผ่น | [BUY-3](BUY-3) | คลัง |
| 6 | ส่งบางส่วน (Backorder) · รับคืนสินค้า | [INV-2](INV-2) | คลัง |
| 7 | รับ Slab คืนจากลูกค้า เลือก Lot ที่กลับมา แล้วตรวจสภาพ (นำกลับไปขายหรือตัดทิ้ง) | [INV-4](INV-4) | คลัง |
| ตั้งค่า | โครงสร้างตำแหน่งคลังหิน (โรง/ล็อก/แถว) | [INV-3](INV-3) | ผู้ดูแลคลัง/ระบบ |
| 8 | ย้ายแผ่นระหว่างตำแหน่ง (Internal Transfer) · นับสต็อกและปรับให้ตรง · สถานะแผ่นเปลี่ยนตามตำแหน่ง | [INV-5](INV-5) | คลัง |
| 9 | รับ FG สำเร็จรูปที่ซื้อ เข้าโซน Stone FG (กรอกกว้าง ยาว หนา จำนวนชิ้น) | [BUY-4](BUY-4) | คลัง |

## ตำแหน่งคลังหลักที่พบใน eg-tst
- `Stone Inventory/Stone Available` — Block และ Slab (มีตำแหน่งย่อยแยกโรง/ล็อก/แถว)
- `EG01/Stock/Stone FG` — FG พร้อมส่ง
- `Stone Inventory/Returned - Inspect` — ของที่ลูกค้าคืน รอตรวจสภาพก่อนกลับไปขาย
- ที่ตั้งลูกค้า (Customers) — ปลายทางของใบส่งของ
