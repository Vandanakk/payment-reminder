# PayTrack – Payment Reminder System

A mini payment reminder system for small businesses to track invoices, 
send payment reminders, and monitor collection status.

## Features

- **Invoice Management** — Create, view, and delete invoices with client details, amount, due date, and description
- **Real Email Reminders** — Send payment reminder emails directly to clients via EmailJS
- **Auto Overdue Detection** — Invoices past their due date are automatically marked as overdue on load
- **Status Tracking** — Mark invoices as pending, paid, or overdue with one click
- **Reminder History** — Every reminder sent is logged with timestamp on the invoice
- **Search & Filter** — Find invoices instantly by client name, email, or status
- **Dashboard** — Summary cards and a pie chart showing paid vs unpaid amounts
- **Responsive UI** — Works on mobile and desktop with a hamburger menu on small screens

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Frontend | React + Vite | Fast setup, component-based UI |
| Styling | Tailwind CSS | Utility-first, responsive out of the box |
| Database | Supabase (PostgreSQL) | Real database, no backend code needed |
| Email | EmailJS | Sends real emails directly from browser |
| Charts | Recharts | Simple, composable React charts |

## Why These Choices

- **Supabase over localStorage** — Real persistent database that works across devices and sessions. Data doesn't disappear when the browser is cleared.
- **EmailJS over a backend email service** — No server needed. Within the time constraint this was the right tradeoff — keeps the stack simple while still sending real emails.
- **Manual routing over React Router** — The app has 4 views. A full router would be overkill. Simple state-based navigation is easier to follow and maintain.

## Setup Instructions

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file in the root with these keys:

\`\`\`
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
\`\`\`

4. Run `npm run dev`

> Note: `.env` is gitignored. Never commit secret keys.

## Project Structure

\`\`\`
src/
├── components/
│   └── Navbar.jsx
├── hooks/
│   └── useInvoices.js     # All database logic in one place
├── pages/
│   ├── Dashboard.jsx      # Summary + chart
│   ├── Invoices.jsx       # List with search/filter
│   ├── NewInvoice.jsx     # Create invoice form
│   └── InvoiceDetail.jsx  # View + send reminder
├── supabase.js            # Supabase client
└── App.jsx                # Root + routing
\`\`\`

## Tradeoffs & What I'd Add With More Time

- **Authentication** — Right now anyone with the URL can see all invoices. Adding Supabase Auth would scope data per user.
- **Deployed backend** — EmailJS is great for prototypes but a backend would allow scheduled automatic reminders.
- **Pagination** — The invoice list loads all records. For large datasets, pagination or infinite scroll would be needed.