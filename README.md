#  Shubham & Ananya — Wedding Planning & Ceremony Coordination Platform

A centralized, interactive web platform built with **pure HTML5, CSS3, and Vanilla JavaScript** to simplify multi-day Indian wedding planning. Designed with a **Royal Velvet & Champagne Gold Glassmorphism** aesthetic, smooth scroll animations, and real-time `localStorage` persistence.

---

##  Key Features

- **👑 Royal Glassmorphism UI:** Frosted-glass cards, animated ambient orbs, smooth scrolling (`IntersectionObserver` reveals), and **Playfair Display + Plus Jakarta Sans** typography.
- **⏱️ Live Countdown Timer:** Real-time countdown to the wedding day (Days, Hours, Minutes, Seconds).
- **📊 Centralized KPI Overview:** Live calculation of Budget Spent vs. Remaining, Confirmed Guest count (with Veg / Non-Veg / Jain split), and Task Completion progress.
- **📅 Multi-Event Run-of-Show Slider:** Horizontal card slider for **Haldi, Mehendi, Sangeet, Shaadi, and Reception** with an interactive **`+30 min Delay`** simulator and live toast notifications.
- **✅ Task Coordinator with Dependencies:** Status tracking (`Pending` → `In Progress` → `Done`) with dependency locking (dependent tasks stay locked until prerequisite tasks are completed).
- **💰 Smart Budget & Expense Tracker:** Add expenses, track advances vs. pending dues, mark dues as paid, and get visual budget limit alerts.
- **🔄 Interactive Role Switcher (RBAC Demo):** Switch instantly between:
  - **Admin / Family View** (Full control)
  - **Vendor View** (Restricted view without family budget)
  - **Guest Invite View** (Digital invite & no-login RSVP form)
- **👥 Guest List & RSVP Manager:** Add, search, and filter guests by RSVP status, dietary preference, and accommodation needs.
- **🛍️ Wedding Shopping Hub:** Quick-links to **Myntra, Amazon, Flipkart, and Meesho** ethnic wear categories plus a local bridal boutique directory.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Glassmorphism, CSS Variables, Responsive Grid/Flexbox), Vanilla JavaScript (ES6+)
- **Icons & Fonts:** Lucide Icons CDN, Google Fonts (*Playfair Display* & *Plus Jakarta Sans*)
- **Data Persistence:** Browser `localStorage` (no backend setup required)

---

## 📁 Project Structure

```text
personal project/
├── wedding.html         # Main HTML5 structure & sections
├── weddingstyle.css     # Royal Velvet & Champagne Gold glassmorphism theme
├── weddingscript.js     # State management, RBAC switcher, RSVP, & interactions
└── README.md            # Project documentation
