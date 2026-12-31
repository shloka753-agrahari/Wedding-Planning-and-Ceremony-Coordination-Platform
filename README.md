# Wedding Planning & Ceremony Coordination Platform

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-336791?style=for-the-badge&logo=postgresql)
![Socket.io](https://img.shields.io/badge/Socket.io-Real--Time-010101?style=for-the-badge&logo=socket.io)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Glassmorphism-38B2AC?style=for-the-badge&logo=tailwind-css)

A centralized, real-time, role-based web platform designed to eliminate the chaos of organizing multi-day weddings. It synchronizes **families, vendors, and guests** with a luxury **Glassmorphism UI**, live Run-of-Show timelines, smart budget tracking, dependency-based task management, and a curated wedding shopping hub.

---

##  Problem Statement

Families planning multi-day weddings (Haldi, Mehendi, Sangeet, Shaadi, Reception) typically juggle scattered WhatsApp groups, spreadsheets, and phone calls. This leads to:
- **Communication Gaps:** Missed venue updates, ritual timing changes, and headcount mismatches.
- **Budget Leakage:** Difficulty tracking advance payments, GST, pending dues, and last-minute costs.
- **Vendor Misalignment:** Caterers, decorators, photographers, and priests lacking a shared real-time schedule when ceremonies run late.
- **Guest & RSVP Chaos:** Manual tracking of attendee counts, dietary preferences (Veg/Non-Veg/Jain), and accommodation needs.
- **Ritual Confusion:** Guests missing dress codes, venue locations, and exact ceremony timings.

---

## Key Features

- **📊 Centralized Admin Dashboard:** Real-time overview of allocated budget vs. spent vs. remaining, confirmed RSVPs, pending tasks, and countdown timer.
- **⏱️ Live Run-of-Show Timeline (`Socket.io`):** Instant WebSocket updates when ceremony timings change—keeping families and vendors synced in real time.
- **💰 Smart Budget & Expense Tracker:** Category-wise expense split (Catering, Decor, Venue, Photography), advance vs. pending dues tracking, and budget overrun alerts.
- **✅ Task Manager with Dependencies:** Self-referencing task workflows (e.g., *"Stage Decoration"* cannot start until *"Tent Setup"* is completed).
- **🤝 Role-Based Access Control (RBAC):**
  - **Admin / Family:** Full control over events, budgets, vendors, and guest lists.
  - **Vendor Portal (`/vendor-portal`):** Restricted access showing only assigned tasks, timeline, and own payment status.
  - **Guest Portal (`/invite/[token]`):** Frictionless, **no-login** public RSVP links tailored to each guest's invited sub-events.
- **🛍️ Curated Wedding Shopping Hub:**
  - Direct quick-links to ethnic & bridal wear categories on **Myntra, Flipkart, Meesho, and Amazon Fashion**.
  - Local bridal market & boutique directory with specialty tags, locations, and Google Maps navigation links.
- **✨ Premium UI/UX:** Frosted-glass **Glassmorphism** cards, smooth horizontal slide carousels, and inertial smooth scrolling powered by **Framer Motion** & **Lenis**.

---

##  Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis, Lucide React |
| **Backend** | Node.js, Express.js, TypeScript, Socket.io |
| **Database & ORM** | PostgreSQL, Prisma ORM |
| **Authentication** | JWT (JSON Web Tokens), Bcrypt |
| **File Storage** | Cloudinary / AWS S3 (Vendor contracts & invites) |
| **Notifications** | Resend / Nodemailer (Email), Twilio / WhatsApp API (Optional) |

---

## Database Schema Overview

Built with **PostgreSQL + Prisma ORM** using a strictly normalized relational schema:

- `users` — Role-based accounts (`ADMIN`, `FAMILY`, `VENDOR`, `GUEST`)
- `weddings` — Core wedding metadata & total budget
- `events` — Multi-day sub-events (`Haldi`, `Mehendi`, `Sangeet`, `Shaadi`, `Reception`)
- `tasks` — Ceremony tasks with `depends_on_task_id` self-referencing foreign key
- `vendors` — Vendor profiles, contracts, categories, and total fees
- `expenses` — Paid vs. pending payments mapped to events and vendors
- `guests` — RSVP status, invite tokens, attendee count, food preference, accommodation flag
- `event_guests` — Many-to-many mapping of guests to specific ceremonies
- `shopping_spots` — Local market stores & boutique locations

---

##Project Structure

```text
wedding-coordination-platform/
├── frontend/                   # Next.js (App Router) + Tailwind CSS
│   └── src/
│       ├── app/
│       │   ├── (auth)/         # Login & Register pages
│       │   ├── (dashboard)/    # Protected Admin/Family Dashboard
│       │   ├── vendor-portal/  # Restricted Vendor View
│       │   ├── shopping-hub/   # Online links & Local bridal stores
│       │   └── invite/[token]/ # Public No-Login Guest RSVP Page
│       ├── components/         # Glassmorphism UI, Charts, Live Timeline
│       └── lib/                # Axios & Socket.io clients
│
└── backend/                    # Node.js + Express + Prisma + Socket.io
    ├── prisma/
    │   └── schema.prisma       # PostgreSQL schema & relations
    └── src/
        ├── config/             # DB & Cloudinary configuration
        ├── middlewares/        # JWT Auth & RBAC guards
        ├── controllers/        # Business logic handlers
        ├── routes/             # REST API (/api/v1/*)
        ├── sockets/            # Real-time timeline WebSocket handlers
        └── server.ts           # Entry point
