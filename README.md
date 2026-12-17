# AI SMART INTERACTION

**When AI Sees, Devices Respond.** เว็บสไลด์ชี้แจงสอบกลางภาคภาคปฏิบัติ (16 สไลด์หลัก + เสริม A–C)
เป็น HTML/CSS/JavaScript ล้วน ไม่ต้องติดตั้งหรือ build ฟอนต์อยู่ในโปรเจกต์แล้ว

## เผยแพร่ด้วย GitHub Pages
1. สร้าง repository ใหม่บน GitHub (แบบ Public)
2. กด **Add file → Upload files** แล้วลาก *ไฟล์และโฟลเดอร์ทั้งหมดที่อยู่ข้างในโฟลเดอร์นี้* ขึ้นไป (`index.html` ต้องอยู่ชั้นบนสุด) แล้วกด Commit
3. ไปที่ **Settings → Pages** เลือก Source = *Deploy from a branch*, Branch = `main`, โฟลเดอร์ `/ (root)` แล้วกด Save
4. รอสักครู่ เว็บจะอยู่ที่ `https://<ชื่อผู้ใช้>.github.io/<ชื่อ repository>/`

ดูในเครื่องก่อนได้โดยเปิด `index.html`

## ปุ่มลัด
| ปุ่ม | ทำอะไร |
|---|---|
| ← → / Space / รีโมตพรีเซนต์ | เปลี่ยนสไลด์ |
| G | สารบัญ |
| N | โน้ตครู |
| F | เต็มจอ |

บนมือถือใช้ปัดซ้าย-ขวาได้

## การแก้ไข
- เนื้อหา: `index.html` (โน้ตครูอยู่ใน `data-note`)
- สีและขนาดตัวอักษร: `css/style.css` (ตัวแปรสีอยู่บรรทัดบนสุด)
- ภาพหน้าจอ Floaino: บันทึกเป็น `assets/floaino.png` จะแสดงในสไลด์เสริม A อัตโนมัติ

> หมายเหตุ: เว็บบน GitHub Pages เปิดดูได้ทุกคน รวมถึงโน้ตครูและเฉลย
> ส่วนการติ๊กและข้อความในแผนงาน ไม่ได้ส่งถึงครู

ฟอนต์ Sarabun ใช้สัญญาอนุญาต SIL Open Font License (ดู `assets/fonts/LICENSE.txt`)
