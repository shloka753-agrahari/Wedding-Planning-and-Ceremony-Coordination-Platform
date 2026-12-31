/* ==========================================================================
   Aarav & Ananya — Wedding Planning & Ceremony Coordination Platform
   Pure Vanilla JS + localStorage Persistence + RBAC Role Switcher
   ========================================================================== */

const STORAGE_KEY = "royal_wedding_platform_v1";
const TOTAL_BUDGET_LIMIT = 2500000; // ₹25,00,000

const defaultData = {
  events: [
    { id: 1, name: "Haldi Ceremony", day: "Feb 14, 2027", time: "10:00", venue: "Poolside Courtyard, Jaipur", dress: "Marigold Yellow Ethnic", map: "https://maps.google.com/?q=Jaipur+Palace" },
    { id: 2, name: "Mehendi & High Tea", day: "Feb 14, 2027", time: "15:30", venue: "Rose Garden Lawn", dress: "Emerald Green & Floral", map: "https://maps.google.com/?q=Jaipur+Palace" },
    { id: 3, name: "Sangeet Night", day: "Feb 15, 2027", time: "19:00", venue: "Grand Crystal Ballroom", dress: "Indo-Western Shimmer", map: "https://maps.google.com/?q=Jaipur+Palace" },
    { id: 4, name: "Baraat & Pheras", day: "Feb 16, 2027", time: "17:30", venue: "Royal Mandap Pavilion", dress: "Traditional Royal Couture", map: "https://maps.google.com/?q=Jaipur+Palace" },
    { id: 5, name: "Grand Reception", day: "Feb 16, 2027", time: "20:30", venue: "Heritage Durbar Hall", dress: "Black Tie / Royal Evening", map: "https://maps.google.com/?q=Jaipur+Palace" }
  ],
  tasks: [
    { id: 1, title: "Tent & Mandap Base Setup", assignee: "Royal Tent House", status: "Done", dependsOn: null },
    { id: 2, title: "Stage Floral Decoration", assignee: "Marigold Decor", status: "In Progress", dependsOn: 1 },
    { id: 3, title: "Finalize Jain & Veg Menu Tasting", assignee: "Shahi Caterers", status: "Pending", dependsOn: null },
    { id: 4, title: "Sound Check for Sangeet DJ", assignee: "Vibe Audio", status: "Pending", dependsOn: 1 },
    { id: 5, title: "Confirm Baraat Band & Ghodi", assignee: "Family Head", status: "Done", dependsOn: null }
  ],
  expenses: [
    { id: 1, title: "The Royal Palace Venue", category: "Venue", total: 900000, paid: 500000 },
    { id: 2, title: "Shahi Royal Catering", category: "Catering", total: 750000, paid: 350000 },
    { id: 3, title: "Marigold Floral Decor", category: "Decor", total: 420000, paid: 200000 },
    { id: 4, title: "LensCraft Photography", category: "Photography", total: 280000, paid: 150000 }
  ],
  vendors: [
    { id: 1, name: "Shahi Royal Catering", category: "Catering", phone: "+91 98201 11223", fee: 750000 },
    { id: 2, name: "Marigold Decor Studio", category: "Decor", phone: "+91 98112 33445", fee: 420000 },
    { id: 3, name: "LensCraft Films", category: "Photography", phone: "+91 99001 55667", fee: 280000 },
    { id: 4, name: "Pt. Rajeshwar Shastri", category: "Priest", phone: "+91 98450 77889", fee: 51000 }
  ],
  guests: [
    { id: 1, name: "Sharma Family (Delhi)", count: 4, food: "Veg", hotel: true, rsvp: "Confirmed" },
    { id: 2, name: "Mehta Family (Mumbai)", count: 3, food: "Jain", hotel: true, rsvp: "Confirmed" },
    { id: 3, name: "Rohan & Priya Kapoor", count: 2, food: "Non-Veg", hotel: false, rsvp: "Pending" },
    { id: 4, name: "Dr. Vikram Malhotra", count: 2, food: "Veg", hotel: true, rsvp: "Declined" }
  ]
};

const onlineShoppingData = [
  {
    title: "Bridal Lehengas",
    desc: "Velvet, zari, and pastel embroidered bridal collections.",
    links: [
      { label: "Myntra", url: "https://www.myntra.com/bridal-lehenga" },
      { label: "Amazon", url: "https://www.amazon.in/s?k=bridal+lehenga" },
      { label: "Flipkart", url: "https://www.flipkart.com/search?q=bridal+lehenga" },
      { label: "Meesho", url: "https://www.meesho.com/search?q=bridal+lehenga" }
    ]
  },
  {
    title: "Groom Sherwanis",
    desc: "Royal silk sherwanis, achkans & safas for the Baraat.",
    links: [
      { label: "Myntra", url: "https://www.myntra.com/men-sherwani" },
      { label: "Amazon", url: "https://www.amazon.in/s?k=men+wedding+sherwani" },
      { label: "Flipkart", url: "https://www.flipkart.com/search?q=men+sherwani" }
    ]
  },
  {
    title: "Haldi & Mehendi",
    desc: "Vibrant marigold yellow kurtas, sarees & sharara sets.",
    links: [
      { label: "Myntra", url: "https://www.myntra.com/haldi-outfit" },
      { label: "Meesho", url: "https://www.meesho.com/search?q=haldi+yellow+dress" },
      { label: "Flipkart", url: "https://www.flipkart.com/search?q=haldi+outfit" }
    ]
  },
  {
    title: "Jewelry & Footwear",
    desc: "Kundan sets, juttis, clutches & coordinated accessories.",
    links: [
      { label: "Amazon", url: "https://www.amazon.in/s?k=kundan+bridal+jewellery" },
      { label: "Myntra", url: "https://www.myntra.com/bridal-jewellery" },
      { label: "Meesho", url: "https://www.meesho.com/search?q=bridal+jewellery" }
    ]
  }
];

const localShopsData = [
  { name: "Johari Bazaar Heritage Silks", specialty: "Bridal Lehengas & Banarasi Sarees", location: "Johari Bazaar, Jaipur", price: "₹25,000 – ₹1,80,000", map: "https://maps.google.com/?q=Johari+Bazaar+Jaipur" },
  { name: "Royal Safa & Sherwani House", specialty: "Groom Couture, Pagdi & Stole", location: "Bapu Bazaar, Jaipur", price: "₹12,000 – ₹75,000", map: "https://maps.google.com/?q=Bapu+Bazaar+Jaipur" },
  { name: "Zaveri Kundan Creations", specialty: "Polki, Meenakari & Bridal Jewelry", location: "MI Road, Jaipur", price: "₹15,000 – ₹3,50,000", map: "https://maps.google.com/?q=MI+Road+Jaipur" }
];

// ==================== STATE HELPERS ====================
let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData;
let currentRole = "admin";
let taskFilter = "All";

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// ==================== COUNTDOWN TIMER ====================
function startCountdown() {
  const target = new Date("Feb 14, 2027 10:00:00").getTime();
  function update() {
    const now = Date.now();
    const diff = Math.max(0, target - now);
    document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

// ==================== RENDER FUNCTIONS ====================
function renderKPIs() {
  const totalSpent = state.expenses.reduce((sum, e) => sum + Number(e.paid), 0);
  const pct = Math.min(100, Math.round((totalSpent / TOTAL_BUDGET_LIMIT) * 100));
  document.getElementById("kpi-spent").textContent = formatINR(totalSpent);
  document.getElementById("kpi-total-budget").textContent = formatINR(TOTAL_BUDGET_LIMIT);
  document.getElementById("kpi-remaining").textContent = `Remaining: ${formatINR(TOTAL_BUDGET_LIMIT - totalSpent)}`;
  const budgetBar = document.getElementById("kpi-budget-bar");
  budgetBar.style.width = `${pct}%`;
  budgetBar.classList.toggle("over-budget", totalSpent > TOTAL_BUDGET_LIMIT);

  const confirmed = state.guests.filter(g => g.rsvp === "Confirmed");
  const totalConfirmedCount = confirmed.reduce((s, g) => s + Number(g.count), 0);
  const veg = confirmed.filter(g => g.food === "Veg").reduce((s, g) => s + Number(g.count), 0);
  const nonVeg = confirmed.filter(g => g.food === "Non-Veg").reduce((s, g) => s + Number(g.count), 0);
  const jain = confirmed.filter(g => g.food === "Jain").reduce((s, g) => s + Number(g.count), 0);
  document.getElementById("kpi-guests").textContent = totalConfirmedCount;
  document.getElementById("kpi-food-split").textContent = `Veg: ${veg} • Non-Veg: ${nonVeg} • Jain: ${jain}`;

  const doneTasks = state.tasks.filter(t => t.status === "Done").length;
  const taskPct = state.tasks.length ? Math.round((doneTasks / state.tasks.length) * 100) : 0;
  document.getElementById("kpi-task-pct").textContent = `${taskPct}%`;
  document.getElementById("kpi-task-bar").style.width = `${taskPct}%`;
  document.getElementById("kpi-task-count").textContent = `${doneTasks} of ${state.tasks.length} tasks completed`;
}

function addMinutesToTime(timeStr, minsToAdd) {
  const [h, m] = timeStr.split(":").map(Number);
  const total = (h * 60 + m + minsToAdd) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function renderTimeline() {
  const slider = document.getElementById("timelineSlider");
  const guestList = document.getElementById("guest-events-list");

  slider.innerHTML = state.events.map(ev => `
    <div class="glass-card event-card">
      <div>
        <span class="event-tag">${ev.day} • ${ev.time}</span>
        <h3 style="margin-top:0.7rem;">${ev.name}</h3>
        <div class="event-meta">
          <span>📍 ${ev.venue}</span>
          <span>✨ Dress Code: ${ev.dress}</span>
        </div>
      </div>
      <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:0.6rem;">
        <button class="btn-gold btn-sm" onclick="delayEvent(${ev.id})">+30 min Delay</button>
        <a href="${ev.map}" target="_blank" class="btn-glass btn-sm">Map</a>
      </div>
    </div>
  `).join("");

  guestList.innerHTML = state.events.map(ev => `
    <div class="glass-card">
      <span class="event-tag">${ev.day} • ${ev.time}</span>
      <h3 style="margin-top:0.5rem;">${ev.name}</h3>
      <p class="muted-text" style="font-size:0.85rem;">${ev.venue}</p>
      <p class="muted-text" style="font-size:0.82rem;">Dress: ${ev.dress}</p>
    </div>
  `).join("");
}

window.delayEvent = (id) => {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;
  ev.time = addMinutesToTime(ev.time, 30);
  saveState();
  renderTimeline();
  showToast(`⏱️ ${ev.name} delayed by 30 mins (New time: ${ev.time}). All vendors notified!`);
};

function renderTasks() {
  const list = document.getElementById("taskList");
  const depSelect = document.getElementById("taskDependsOn");

  depSelect.innerHTML = `<option value="">No Dependency</option>` +
    state.tasks.map(t => `<option value="${t.id}">Depends on: ${t.title}</option>`).join("");

  const filtered = taskFilter === "All" ? state.tasks : state.tasks.filter(t => t.status === taskFilter);
  list.innerHTML = filtered.map(task => {
    const depTask = task.dependsOn ? state.tasks.find(t => t.id === Number(task.dependsOn)) : null;
    const isLocked = depTask && depTask.status !== "Done";
    const badgeClass = isLocked
      ? "status-locked"
      : task.status === "Done" ? "status-done" : task.status === "In Progress" ? "status-inprogress" : "status-pending";

    return `
      <div class="glass-card task-item">
        <div>
          <div class="task-title ${task.status === "Done" ? "done" : ""}">${task.title}</div>
          <p class="muted-text" style="font-size:0.82rem;">
            Assigned: ${task.assignee} ${depTask ? `• Requires: <em>${depTask.title}</em>` : ""}
          </p>
        </div>
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <span class="status-badge ${badgeClass}">${isLocked ? "Locked" : task.status}</span>
          <button class="btn-glass btn-sm" onclick="cycleTask(${task.id})" ${isLocked ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""}>
            Update Status
          </button>
          ${currentRole === "admin" ? `<button class="btn-glass btn-sm" onclick="deleteTask(${task.id})">✕</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

window.cycleTask = (id) => {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  const order = ["Pending", "In Progress", "Done"];
  task.status = order[(order.indexOf(task.status) + 1) % order.length];
  saveState();
  renderTasks();
  renderKPIs();
  showToast(`Task "${task.title}" marked as ${task.status}`);
};

window.deleteTask = (id) => {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
  renderKPIs();
};

function renderExpenses() {
  const tbody = document.getElementById("expenseTableBody");
  tbody.innerHTML = state.expenses.map(e => {
    const due = Math.max(0, e.total - e.paid);
    return `
      <tr>
        <td><strong>${e.title}</strong></td>
        <td>${e.category}</td>
        <td>${formatINR(e.total)}</td>
        <td>${formatINR(e.paid)}</td>
        <td style="color:${due > 0 ? "var(--warning)" : "var(--success)"}">${formatINR(due)}</td>
        <td>
          ${due > 0 ? `<button class="btn-gold btn-sm" onclick="markPaid(${e.id})">Mark Paid</button>` : ""}
          <button class="btn-glass btn-sm" onclick="deleteExpense(${e.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}

window.markPaid = (id) => {
  const exp = state.expenses.find(e => e.id === id);
  if (exp) {
    exp.paid = exp.total;
    saveState();
    renderExpenses();
    renderKPIs();
    showToast(`Marked "${exp.title}" as fully paid!`);
  }
};

window.deleteExpense = (id) => {
  state.expenses = state.expenses.filter(e => e.id !== id);
  saveState();
  renderExpenses();
  renderKPIs();
};

function renderVendors() {
  const grid = document.getElementById("vendorGrid");
  grid.innerHTML = state.vendors.map(v => `
    <div class="glass-card">
      <span class="event-tag">${v.category}</span>
      <h3 style="margin:0.7rem 0 0.3rem;">${v.name}</h3>
      <p class="muted-text">📞 ${v.phone}</p>
      ${currentRole === "admin" ? `<p class="muted-text" style="margin-top:0.4rem;">Agreed Fee: <strong>${formatINR(v.fee)}</strong></p>` : ""}
    </div>
  `).join("");
}

function renderGuests(query = "") {
  const tbody = document.getElementById("guestTableBody");
  const filtered = state.guests.filter(g => g.name.toLowerCase().includes(query.toLowerCase()));
  tbody.innerHTML = filtered.map(g => `
    <tr>
      <td><strong>${g.name}</strong></td>
      <td>${g.count}</td>
      <td>${g.food}</td>
      <td>${g.hotel ? "Yes" : "No"}</td>
      <td><span class="status-badge ${g.rsvp === "Confirmed" ? "status-done" : g.rsvp === "Pending" ? "status-pending" : "status-locked"}">${g.rsvp}</span></td>
      <td><button class="btn-glass btn-sm" onclick="deleteGuest(${g.id})">Remove</button></td>
    </tr>
  `).join("");
}

window.deleteGuest = (id) => {
  state.guests = state.guests.filter(g => g.id !== id);
  saveState();
  renderGuests(document.getElementById("guestSearch").value);
  renderKPIs();
};

function renderShopping() {
  document.getElementById("onlineShoppingGrid").innerHTML = onlineShoppingData.map(item => `
    <div class="glass-card">
      <h3>${item.title}</h3>
      <p class="muted-text" style="font-size:0.86rem; margin-top:0.35rem;">${item.desc}</p>
      <div class="shop-links">
        ${item.links.map(l => `<a href="${l.url}" target="_blank" class="btn-glass btn-sm">${l.label} ↗</a>`).join("")}
      </div>
    </div>
  `).join("");

  document.getElementById("localShopsGrid").innerHTML = localShopsData.map(shop => `
    <div class="glass-card">
      <span class="event-tag">${shop.price}</span>
      <h3 style="margin:0.6rem 0 0.3rem;">${shop.name}</h3>
      <p class="muted-text" style="font-size:0.88rem;">${shop.specialty}</p>
      <p class="muted-text" style="font-size:0.82rem; margin:0.4rem 0 0.9rem;">📍 ${shop.location}</p>
      <a href="${shop.map}" target="_blank" class="btn-gold btn-sm">Open in Maps</a>
    </div>
  `).join("");
}

// ==================== RBAC ROLE SWITCHER ====================
function applyRole(role) {
  currentRole = role;
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.role === role);
  });

  const mainView = document.getElementById("main-app-view");
  const guestView = document.getElementById("guest-portal-view");
  const badge = document.getElementById("activeRoleBadge");

  if (role === "guest") {
    mainView.classList.add("hidden-view");
    guestView.classList.remove("hidden-view");
    guestView.classList.add("visible");
    showToast("Switched to Guest Invite & RSVP Portal");
    return;
  }

  mainView.classList.remove("hidden-view");
  guestView.classList.add("hidden-view");

  document.querySelectorAll(".admin-only").forEach(el => {
    el.style.display = role === "admin" ? "" : "none";
  });

  badge.textContent = role === "admin" ? "Admin / Family Head Portal" : "Vendor Coordination Portal (Limited Access)";
  renderTasks();
  renderVendors();
  showToast(`Switched to ${role === "admin" ? "Admin / Family" : "Vendor"} View`);
}

// ==================== EVENT LISTENERS ====================
document.querySelectorAll(".role-btn").forEach(btn => {
  btn.addEventListener("click", () => applyRole(btn.dataset.role));
});

document.getElementById("slideLeft").addEventListener("click", () => {
  document.getElementById("timelineSlider").scrollBy({ left: -340, behavior: "smooth" });
});
document.getElementById("slideRight").addEventListener("click", () => {
  document.getElementById("timelineSlider").scrollBy({ left: 340, behavior: "smooth" });
});

document.querySelectorAll("#taskFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#taskFilters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    taskFilter = btn.dataset.filter;
    renderTasks();
  });
});

document.getElementById("taskForm").addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const assignee = document.getElementById("taskAssignee").value.trim();
  const dependsOn = document.getElementById("taskDependsOn").value || null;
  state.tasks.push({ id: Date.now(), title, assignee, status: "Pending", dependsOn: dependsOn ? Number(dependsOn) : null });
  saveState();
  e.target.reset();
  renderTasks();
  renderKPIs();
  showToast("New task added to coordinator!");
});

document.getElementById("expenseForm").addEventListener("submit", e => {
  e.preventDefault();
  state.expenses.push({
    id: Date.now(),
    title: document.getElementById("expTitle").value.trim(),
    category: document.getElementById("expCategory").value,
    total: Number(document.getElementById("expTotal").value),
    paid: Number(document.getElementById("expPaid").value)
  });
  saveState();
  e.target.reset();
  renderExpenses();
  renderKPIs();
  showToast("Expense recorded and budget updated!");
});

document.getElementById("vendorForm").addEventListener("submit", e => {
  e.preventDefault();
  state.vendors.push({
    id: Date.now(),
    name: document.getElementById("vendorName").value.trim(),
    category: document.getElementById("vendorCat").value,
    phone: document.getElementById("vendorPhone").value.trim(),
    fee: Number(document.getElementById("vendorFee").value)
  });
  saveState();
  e.target.reset();
  renderVendors();
  showToast("Vendor added to hub!");
});

document.getElementById("guestForm").addEventListener("submit", e => {
  e.preventDefault();
  state.guests.push({
    id: Date.now(),
    name: document.getElementById("guestName").value.trim(),
    count: Number(document.getElementById("guestCount").value),
    food: document.getElementById("guestFood").value,
    rsvp: document.getElementById("guestRsvp").value,
    hotel: document.getElementById("guestAccom").checked
  });
  saveState();
  e.target.reset();
  renderGuests();
  renderKPIs();
  showToast("Guest added to RSVP list!");
});

document.getElementById("guestSearch").addEventListener("input", e => {
  renderGuests(e.target.value);
});

document.getElementById("publicRsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  state.guests.push({
    id: Date.now(),
    name: document.getElementById("rsvpName").value.trim(),
    count: Number(document.getElementById("rsvpCount").value),
    food: document.getElementById("rsvpFood").value,
    rsvp: document.getElementById("rsvpStatus").value,
    hotel: document.getElementById("rsvpAccom").checked
  });
  saveState();
  e.target.reset();
  renderKPIs();
  renderGuests();
  showToast("Thank you! Your RSVP has been recorded.");
});

// ==================== SCROLL REVEAL OBSERVER ====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ==================== INIT ====================
renderKPIs();
renderTimeline();
renderTasks();
renderExpenses();
renderVendors();
renderGuests();
renderShopping();
startCountdown();
if (window.lucide) lucide.createIcons();