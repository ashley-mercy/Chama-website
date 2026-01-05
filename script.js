/* ===== ADMIN PASSWORD ===== */
const ADMIN_PASSWORD = "1234"; // CHANGE THIS

/* ===== ROUND ROBIN RESET ===== */
const RESET_DAYS = 7;
const RESET_KEY = "lastResetDate";

function resetWeeklyPayments() {
  const lastReset = localStorage.getItem(RESET_KEY);
  const today = new Date();

  if (!lastReset) {
    localStorage.setItem(RESET_KEY, today.toISOString());
    return;
  }

  const lastDate = new Date(lastReset);
  const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

  if (diffDays >= RESET_DAYS) {
    localStorage.clear();
    localStorage.setItem(RESET_KEY, today.toISOString());
  }
}

/* ===== PAYMENT CONFIRMATION ===== */
function confirmPayment() {
  const member = document.getElementById("memberName").value;

  if (!member) {
    alert("Please select a member");
    return;
  }

  localStorage.setItem(member, "paid");
  document.getElementById("message").innerText =
    member + " marked as PAID successfully!";
}

/* ===== AUTO-UPDATE MEMBER STATUS ON LOAD ===== */
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".member-card");

  cards.forEach(card => {
    const name = card.getAttribute("data-name");
    const status = localStorage.getItem(name);
    const badge = card.querySelector(".badge");

    if (status === "paid") {
      badge.textContent = "Paid";
      badge.classList.remove("unpaid");
      badge.classList.add("paid");
    } else {
      badge.textContent = "Not Paid";
      badge.classList.remove("paid");
      badge.classList.add("unpaid");
    }
  });
});

/* ===== EXPORT TO EXCEL ===== */
function exportToCSV() {
  let csv = "Name,Status\n";
  const cards = document.querySelectorAll(".member-card");

  cards.forEach(card => {
    const name = card.getAttribute("data-name");
    const status = localStorage.getItem(name) === "paid" ? "Paid" : "Not Paid";
    csv += `${name},${status}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "chama_payments.csv";
  a.click();
}

/* ===== ADMIN DASHBOARD ===== */
function adminLogin() {
  const input = document.getElementById("adminPassword").value;

  if (input === ADMIN_PASSWORD) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadAdminMembers();
  } else {
    document.getElementById("loginMsg").innerText = "Wrong password!";
  }
}

function loadAdminMembers() {
  const members = [
    "Jane Doe",
    "John Doe",
    "Mary Doe",
    "Peter Mwangi",
    "Lucy Wanjiku"
  ];

  const container = document.getElementById("adminMembers");
  container.innerHTML = "";

  members.forEach(name => {
    const status = localStorage.getItem(name) === "paid" ? "Paid" : "Not Paid";

    container.innerHTML += `
      <div class="member-card">
        <h3>${name}</h3>
        <p>Status: <strong>${status}</strong></p>
        <button onclick="markPaid('${name}')">Mark Paid</button>
        <button onclick="markUnpaid('${name}')">Mark Not Paid</button>
      </div>
    `;
  });
}

function markPaid(name) {
  localStorage.setItem(name, "paid");
  loadAdminMembers();
}

function markUnpaid(name) {
  localStorage.removeItem(name);
  loadAdminMembers();
}

function logout() {
  location.reload();
}