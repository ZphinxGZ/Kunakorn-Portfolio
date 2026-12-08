import type { Project } from './projects'
import type { Locale } from '../locales/copy'

export const development: Record<Project['id'], Record<Locale, string>> = {
  stock: {
    en: 'Connected weekly sales data to a Python forecast from C# and applied SQL Server and EF Core to inventory workflows.',
    th: 'เชื่อมข้อมูลยอดขายรายสัปดาห์จาก C# เข้ากับโมเดล Python และใช้ SQL Server กับ EF Core ในงานจัดการสต็อก',
  },
  coffee: {
    en: 'Worked on the café REST backend and practiced structuring Express routes, services, and Mongoose models around ordering workflows.',
    th: 'ร่วมพัฒนา REST API ของร้านกาแฟ และฝึกจัดโครงสร้าง Express route, service และโมเดล Mongoose สำหรับระบบสั่งซื้อ',
  },
  shop: {
    en: 'Built the storefront and admin flows independently, applying MVC, relational data modeling, and checkout logic with promotions.',
    th: 'พัฒนาหน้าร้านและส่วนผู้ดูแลด้วยตนเอง โดยใช้ MVC ออกแบบข้อมูลเชิงสัมพันธ์ และเขียนขั้นตอนสั่งซื้อที่รองรับโปรโมชัน',
  },
  history: {
    en: 'Built the History table and record dialog, practicing React state management through filtering, pagination, and detail views.',
    th: 'พัฒนาตารางประวัติและกล่องรายละเอียด ฝึกจัดการสถานะ React สำหรับตัวกรอง การแบ่งหน้า และการดูรายละเอียดรายการ',
  },
}
