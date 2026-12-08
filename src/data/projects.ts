import type { Locale } from '../locales/copy'

export type Category = 'backend' | 'fullstack' | 'frontend'
type ProjectCopy = {
  role: string
  description: string
  responsibilities: string[]
  features: string[]
  architecture: string
  challenge: string
  takeaway: string
}

export type Project = {
  id: 'stock' | 'coffee' | 'shop' | 'history'
  title: string
  code: string
  category: Category
  repository: string
  demo?: string
  stack: string[]
  sources: { label: string; path: string }[]
  copy: Record<Locale, ProjectCopy>
}

export const projects: Project[] = [
  {
    id: 'stock', title: 'BAPSM+', code: 'C# / Python', category: 'backend',
    repository: 'https://github.com/ZphinxGZ/BAPSM-Plus',
    stack: ['C#', 'ASP.NET Core MVC', 'EF Core', 'SQL Server', 'Python', 'XGBoost', 'Azure'],
    sources: [
      { label: 'Dashboard service', path: 'BAPStockManagement/Services/SmartStockDashboardService.cs' },
      { label: 'Forecasting README', path: 'BAPStockManagement/Forecasting/README.md' },
      { label: 'Data model', path: 'BAPStockManagement/Models/BAPStockContext.cs' },
    ],
    copy: {
      en: {
        role: 'Backend Developer',
        description: 'A warehouse management system that connects inventory movements and sales history to weekly AI demand forecasts.',
        responsibilities: ['Backend workflows for inventory, stock movements, and database access.', 'Integrating the weekly Python forecast into the stock dashboard.'],
        features: ['Stock movement ledger and balance monitoring', 'Weekly demand forecasting across nine product segments', 'SKU-level recommendations based on recent sales share'],
        architecture: 'ASP.NET Core MVC services read the inventory and sales ledger through EF Core and SQL Server. The dashboard aggregates weekly sales and hands JSON to a Python worker, which loads registered models and returns predictions by segment.',
        challenge: 'Forecast inputs need a consistent week boundary and comparable quantities. The service builds Monday-based series from completed weeks, chooses quantities by selling unit, and distributes segment forecasts by recent SKU sales share.',
        takeaway: 'Working across the database, C# service, and Python inference boundary in a single inventory workflow.',
      },
      th: {
        role: 'นักพัฒนา Backend',
        description: 'ระบบจัดการคลังสินค้าที่นำข้อมูลการเคลื่อนไหวสต็อกและประวัติการขายมาพยากรณ์ความต้องการรายสัปดาห์ด้วย AI',
        responsibilities: ['พัฒนา Backend สำหรับงานคลัง การเคลื่อนไหวสต็อก และการเข้าถึงฐานข้อมูล', 'เชื่อมระบบพยากรณ์รายสัปดาห์จาก Python เข้ากับแดชบอร์ดสต็อก'],
        features: ['บันทึกการเคลื่อนไหวและติดตามยอดคงเหลือ', 'พยากรณ์ความต้องการรายสัปดาห์สำหรับสินค้า 9 กลุ่ม', 'แนะนำระดับ SKU ตามสัดส่วนยอดขายช่วงล่าสุด'],
        architecture: 'บริการ ASP.NET Core MVC อ่านบัญชีรายการสต็อกและยอดขายผ่าน EF Core และ SQL Server แดชบอร์ดรวมยอดขายรายสัปดาห์เป็น JSON ให้โปรแกรม Python โหลดโมเดลที่ลงทะเบียนและคืนผลรายกลุ่ม',
        challenge: 'ข้อมูลพยากรณ์ต้องใช้ขอบเขตสัปดาห์และหน่วยขายที่สอดคล้องกัน ระบบใช้สัปดาห์ที่สิ้นสุดแล้วโดยเริ่มวันจันทร์ เลือกจำนวนตามหน่วยขาย และกระจายผลพยากรณ์รายกลุ่มตามสัดส่วนการขายของแต่ละ SKU',
        takeaway: 'การเชื่อมฐานข้อมูล บริการ C# และการพยากรณ์ใน Python เข้ากับงานคลังสินค้า',
      },
    },
  },
  {
    id: 'coffee', title: 'Coffee Corner', code: 'CSI-400 Final Project', category: 'backend',
    repository: 'https://github.com/ZphinxGZ/CSI-400-Final-Project',
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Swagger', 'React'],
    sources: [
      { label: 'Express entry point', path: 'BackEnd/server.js' },
      { label: 'Order model', path: 'BackEnd/src/models/orders.js' },
      { label: 'POS routes', path: 'BackEnd/src/routes/posorders.routes.js' },
    ],
    copy: {
      en: {
        role: 'Backend Developer',
        description: 'A café ordering and shop-management application with online orders, a point of sale, queues, and stock workflows.',
        responsibilities: ['Backend development for a team-built café application, including REST APIs and data models.'],
        features: ['Menu, cart, and customer orders', 'Shop POS and queue management', 'Inventory and stock movement logs', 'Swagger API documentation'],
        architecture: 'The React client uses an Express API. Route modules call controllers and services, with Mongoose models for orders, products, stock, and other shop data stored in MongoDB.',
        challenge: 'Online orders and shop POS have distinct workflows. Separate routes keep those entry points clear while dedicated product and stock services handle shared shop data.',
        takeaway: 'Organizing a multi-module REST backend with explicit responsibilities across routes, controllers, services, and database models.',
      },
      th: {
        role: 'นักพัฒนา Backend',
        description: 'แอปพลิเคชันสั่งกาแฟและจัดการร้าน รองรับออเดอร์ออนไลน์ ระบบขายหน้าร้าน คิว และสต็อก',
        responsibilities: ['ร่วมพัฒนา Backend ของแอปร้านกาแฟ โดยทำงานด้าน REST API และโมเดลข้อมูล'],
        features: ['เมนู ตะกร้า และคำสั่งซื้อของลูกค้า', 'ระบบขายหน้าร้านและจัดการคิว', 'สต็อกและบันทึกการเคลื่อนไหวสินค้า', 'เอกสาร API ผ่าน Swagger'],
        architecture: 'ส่วนติดต่อ React เรียก Express API แต่ละ route เชื่อมกับ controller และ service โดยใช้โมเดล Mongoose สำหรับคำสั่งซื้อ สินค้า สต็อก และข้อมูลร้านใน MongoDB',
        challenge: 'ออเดอร์ออนไลน์และการขายหน้าร้านมีขั้นตอนต่างกัน จึงมี route แยกตามช่องทาง และมี service สินค้าและสต็อกที่ดูแลข้อมูลร้านร่วมกัน',
        takeaway: 'การจัดโครงสร้าง REST Backend หลายโมดูลโดยแบ่งหน้าที่ระหว่าง route, controller, service และโมเดลฐานข้อมูล',
      },
    },
  },
  {
    id: 'shop', title: 'CSI-402 Final Project', code: 'E-commerce', category: 'fullstack',
    repository: 'https://github.com/ZphinxGZ/CSI-402-Final-Project',
    stack: ['C#', 'ASP.NET Core MVC', 'Razor', 'EF Core', 'MySQL', 'Bootstrap'],
    sources: [
      { label: 'Order controller', path: 'Controllers/OrderController.cs' },
      { label: 'Database context', path: 'Models/Projectcsi402dbContext.cs' },
      { label: 'Project dependencies', path: 'CSI-402-Final-Project.csproj' },
    ],
    copy: {
      en: {
        role: 'Individual Developer',
        description: 'An individual e-commerce project with a customer storefront, checkout, promotions, and an administration area.',
        responsibilities: ['Developed the storefront, MVC controllers and views, relational data model, and administration screens as an individual project.'],
        features: ['Product catalog, categories, and promotions', 'Cart, checkout, and order history', 'Accounts and shipping addresses', 'Admin views for products, promotions, orders, and users'],
        architecture: 'ASP.NET Core MVC renders Razor views and routes requests to controllers. EF Core and the Pomelo provider map products, promotion links, carts, orders, and addresses to MySQL.',
        challenge: 'Checkout coordinates cart items, layered promotion rules, order records, and stock changes. The order flow calculates discounts and records the purchase from the cart.',
        takeaway: 'Building a complete customer and admin workflow independently with server-rendered pages and a relational schema.',
      },
      th: {
        role: 'นักพัฒนาโปรเจกต์เดี่ยว',
        description: 'เว็บอีคอมเมิร์ซงานเดี่ยวที่มีหน้าร้าน การชำระรายการสั่งซื้อ โปรโมชัน และส่วนผู้ดูแลระบบ',
        responsibilities: ['พัฒนาหน้าร้าน controller และ view แบบ MVC โมเดลข้อมูลเชิงสัมพันธ์ และหน้าผู้ดูแลระบบด้วยตนเอง'],
        features: ['แคตตาล็อกสินค้า หมวดหมู่ และโปรโมชัน', 'ตะกร้า การสั่งซื้อ และประวัติออเดอร์', 'บัญชีผู้ใช้และที่อยู่จัดส่ง', 'หน้าจัดการสินค้า โปรโมชัน ออเดอร์ และผู้ใช้'],
        architecture: 'ASP.NET Core MVC ใช้ Razor สร้างหน้าเว็บและส่งคำขอให้ controller ส่วน EF Core และ Pomelo ใช้จัดเก็บสินค้า ความสัมพันธ์ของโปรโมชัน ตะกร้า คำสั่งซื้อ และที่อยู่ใน MySQL',
        challenge: 'ขั้นตอนสั่งซื้อต้องประสานข้อมูลตะกร้า โปรโมชันหลายระดับ การบันทึกออเดอร์ และการตัดสต็อก ระบบคำนวณส่วนลดและสร้างออเดอร์จากตะกร้า',
        takeaway: 'การพัฒนากระบวนการทั้งฝั่งลูกค้าและผู้ดูแลด้วยตนเอง โดยใช้หน้าเว็บที่เรนเดอร์บนเซิร์ฟเวอร์และฐานข้อมูลเชิงสัมพันธ์',
      },
    },
  },
  {
    id: 'history', title: 'Warehouse Management System', code: 'History module', category: 'frontend',
    repository: 'https://github.com/ZphinxGZ/WMS_Project',
    stack: ['React', 'Vite', 'React Bootstrap', 'CSS'],
    sources: [
      { label: 'History page', path: 'src/Pages/DataHistory/DataHistory.jsx' },
      { label: 'History modal', path: 'src/Pages/DataHistory/ModalDataHistory/ModalDataHistory.jsx' },
      { label: 'Dependencies', path: 'package.json' },
    ],
    copy: {
      en: {
        role: 'Frontend Developer (History Module)',
        description: 'The History module of a group warehouse project, focused on finding and reviewing warehouse records.',
        responsibilities: ['Built the History page and its table interactions.', 'Implemented the record-detail dialog within the History module.'],
        features: ['History table with status filtering and pagination', 'Detail dialog for selected records', 'Local History data and interaction state'],
        architecture: 'A React History page reads a local data module, filters and paginates rows in component state, and opens a React Bootstrap dialog for the selected record.',
        challenge: 'Warehouse users need to locate a record and inspect it without leaving the list. The module combines filtered rows, pagination, and a detail dialog.',
        takeaway: 'Delivering an interactive, well-scoped frontend module as part of a team project.',
      },
      th: {
        role: 'นักพัฒนา Frontend (โมดูล History)',
        description: 'โมดูลประวัติของโปรเจกต์คลังสินค้ากลุ่ม สำหรับค้นหาและตรวจสอบรายการย้อนหลัง',
        responsibilities: ['พัฒนาหน้า History และการโต้ตอบกับตาราง', 'พัฒนากล่องแสดงรายละเอียดรายการในโมดูล History'],
        features: ['ตารางประวัติพร้อมตัวกรองสถานะและการแบ่งหน้า', 'กล่องรายละเอียดของรายการที่เลือก', 'ข้อมูลและสถานะการโต้ตอบภายในโมดูล History'],
        architecture: 'หน้า History ใน React ใช้ข้อมูลจากโมดูลภายใน กรองและแบ่งแถวในสถานะของคอมโพเนนต์ และเปิดกล่องรายละเอียดด้วย React Bootstrap',
        challenge: 'ผู้ใช้คลังสินค้าต้องค้นหาและดูรายละเอียดโดยอยู่ในหน้ารายการเดิม โมดูลจึงรวมตัวกรอง การแบ่งหน้า และกล่องรายละเอียดไว้ด้วยกัน',
        takeaway: 'การรับผิดชอบโมดูล Frontend ที่มีขอบเขตชัดเจนภายในโปรเจกต์กลุ่ม',
      },
    },
  },
]
