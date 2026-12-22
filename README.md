# ShopSphere — Full-Stack E-Commerce Platform
ShopSphere is a complete, responsive e-commerce storefront and admin portal.

## 🚀 Live Demo

Explore the live ShopSphere E-Commerce Platform:
🔗 **Live Website:** https://lustrous-starlight-aefc0d.netlify.app

ShopSphere is a complete, responsive e-commerce storefront and admin portal designed for a **React + Java Spring Boot + MySQL** architecture.

## Project Structure

```
shopsphere/
├── frontend/               # Production React + Vite project (API-ready)
│   ├── public/images/      # Studio product photography & SVG renders
│   └── src/
│       ├── components/     # Reusable UI, Header, Footer, Cards, Tables, AdminSidebar
│       ├── context/        # Unified StoreContext (cart, auth roles, CRUD, toasts)
│       ├── data/           # Realistic sample catalog, orders, customers, metrics
│       ├── pages/
│       │   ├── customer/   # 9 Customer pages (Home, Register, Login, Catalog, PDP, Cart, Checkout, Confirmation, Orders)
│       │   └── admin/      # 6 Admin pages (Overview, Products, Categories, Orders, Customers, Inventory)
│       ├── services/       # Spring Boot REST client (src/services/api.js)
│       └── styles/         # Design tokens & responsive layout rules
├── preview/                # Zero-build interactive preview runnable in any browser
└── backend/
    └── schema.sql          # MySQL 8.0 database schema
```

## Design System

- **Primary Brand Color**: Deep Navy `#0A2540` (Hover `#123456`, Soft `#E8EFF7`)
- **Subtle Accent**: Royal Blue `#2563EB`
- **Backgrounds**: Light Page `#F8FAFC`, White Cards `#FFFFFF`, Studio Product Surface `#F1F5F9`
- **Typography**: `Inter` / system sans-serif stack
- **Semantic Status**: Success `#16A34A`, Warning `#D97706`, Danger `#DC2626`, Info `#1D4ED8`

## Running the Full-Stack Application

### 1. Backend (Java 21 + Spring Boot 3.3 + MySQL 8)
```bash
cd backend
mvn spring-boot:run
```
- Runs on `http://localhost:8080` and connects to `jdbc:mysql://localhost:3306/shopsphere_db` (`root` / `root` by default, configurable via `SPRING_DATASOURCE_*`).
- Automatically seeds 4 categories, 16 products, demo customer (`maya.lin@example.com` / `password123`), demo admin (`admin@shopsphere.com` / `admin123`), and sample orders.
- Run backend tests (using in-memory H2 profile): `mvn test`.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
- Runs on `http://localhost:5173` and proxies `/api/*` to `http://localhost:8080`.

### 3. End-to-End QA Automation (Playwright)
```bash
cd e2e
npm install
npx playwright install chromium
npx playwright test
```
