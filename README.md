# Invoice Management System

A full-stack invoice management module built with the MERN stack. Supports invoice viewing, payment processing, and archive/restore workflows with enforced business rules.

## Tech Stack

**Frontend:** React.js, Vite

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

## Features

**Invoice View**
- Invoice details with status badge (DRAFT / PAID)
- Issue date and due date display
- Line items with quantity and unit price

**Payment System**
- Add payments from UI
- Overpayment prevention at API level
- Auto-updates amount paid, balance due, and status
- Status auto-switches to PAID when balance reaches zero
- Payment history with dates

**Business Rules**
- Line total = quantity × unit price
- Total = sum of all line totals
- Balance due = total − amount paid
- Overpayment blocked at both API and UI level

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /invoices/:id | Get invoice details |
| POST | /invoices/:id/payments | Add payment |
| PATCH | /invoices/:id/archive | Archive invoice |
| PATCH | /invoices/:id/restore | Restore invoice |

## Project Structure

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

## Local Setup

**1. Clone the repository**

```bash
git clone https://github.com/karthiknani229-art/invoice-assignment.git
cd invoice-assignment
```

**2. Backend setup**

```bash
cd backend
npm install
npm run dev
```

Backend runs at: http://localhost:5000

**3. Frontend setup**

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

## Usage

Navigate to an invoice page:

```
http://localhost:5173/invoices/<invoice_id>
```

Test flow:
1. View invoice totals and payment history
2. Click Add Payment and enter an amount
3. Verify totals update and payment appears in history
4. Fully pay the invoice and confirm status switches to PAID

## Validation Rules

- Amount ≤ 0 → rejected
- Amount > balance due → rejected
- Valid payment → accepted and totals updated
- Balance = 0 → status automatically set to PAID

## Author

Penta Karthik — [GitHub](https://github.com/karthiknani229-art)
