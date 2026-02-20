# Invoice Details Module – MERN Stack

## 🎯 Objective

This project implements an **Invoice Details Module** built using the MERN stack as per the assignment requirements.
It demonstrates full-stack integration including database modeling, backend APIs, and a clean React frontend with payment functionality.

---

## 🚀 Tech Stack

**Frontend:** React.js (Vite)
**Backend:** Node.js + Express.js
**Database:** MongoDB (Mongoose)

---

## ✨ Features Implemented

### 📄 Invoice Module

* View invoice details
* Status badge (DRAFT / PAID)
* Issue date and due date display
* Clean responsive layout

### 💰 Payment System

* Add payment from UI
* Prevent overpayment
* Auto-update:

  * `amountPaid`
  * `balanceDue`
  * status → **PAID** when fully paid
* Payments list with date

### 🧠 Business Rules Enforced

* Line total = quantity × unit price
* Total = sum of line totals
* BalanceDue = total − amountPaid
* Overpayment blocked at API level
* Status auto-switches to PAID

### 🗄️ Backend APIs

* Get Invoice Details
* Add Payment
* Archive Invoice
* Restore Invoice

---

## 📁 Project Structure

```
invoice-assignment/
│
├── backend/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Backend Setup

### 1️⃣ Navigate to backend

```bash
cd backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run server

```bash
npm run dev
```

✅ Backend runs on:

```
http://localhost:5000
```

---

## 💻 Frontend Setup

### 1️⃣ Navigate to frontend

```bash
cd frontend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start React app

```bash
npm run dev
```

✅ Frontend runs on:

```
http://localhost:5173
```

*(port may vary — check terminal)*

---

## 🔗 Main Route

```
/invoices/:id
```

### Example

```
http://localhost:5173/invoices/<invoice_id>
```

---

## 🧪 Sample Test Flow

1. Open invoice page
2. View totals and payments
3. Click **+ Add Payment**
4. Enter amount
5. Verify:

   * totals update
   * payment appears
   * status becomes PAID when balance = 0

---

## 🔒 Validation Rules

* ❌ amount ≤ 0 → rejected
* ❌ amount > balanceDue → rejected
* ✅ valid payment → accepted
* ✅ fully paid → status = PAID

---

## 🚫 Not Implemented (Optional Enhancements)

The following were optional and can be added later:

* Authentication
* PDF generation
* Tax logic
* Multi-currency
* Advanced animations

---

## 👨‍💻 Author

**Nikhil**

---

## 🙏 Notes

* Built strictly using the requested MERN stack
* Focused on clean architecture and business rule enforcement
* Designed for easy extensibility

---
