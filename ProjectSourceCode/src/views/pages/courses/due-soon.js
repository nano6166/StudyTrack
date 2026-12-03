// Due-soon banner on the My courses page: lists unfinished assignments due in the next 3 days.
// Uses the existing GET /courses/api/deadlines route, so no server changes are needed.
const DUE_SOON_DAYS = 3;

// Whole days from today to a "YYYY-MM-DD" date (0 = today, 1 = tomorrow, negative = overdue).
function daysUntil(dueDate, today) {
  const [y, m, d] = dueDate.split("-").map(Number);
  const due = Date.UTC(y, m - 1, d);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((due - now) / 86400000);
}

// Keep deadlines that are not done and due between today and DUE_SOON_DAYS days from now, soonest first.
function dueSoon(deadlines, today) {
  return deadlines
    .filter((d) => !d.completed && d.dueDate)
    .map((d) => ({ ...d, days: daysUntil(d.dueDate, today) }))
    .filter((d) => d.days >= 0 && d.days <= DUE_SOON_DAYS)
    .sort((a, b) => a.days - b.days);
}

function dueLabel(days) {
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}

async function showDueSoonBanner() {
  const banner = document.querySelector("#dueSoonBanner");
  const list = document.querySelector("#dueSoonList");
  if (!banner || !list) return;

  try {
    const response = await fetch("/courses/api/deadlines", { credentials: "same-origin" });
    if (!response.ok) return; // courses.js already handles signed-out users and errors
    const items = dueSoon(await response.json(), new Date());
    if (items.length === 0) return;

    for (const item of items) {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${item.course}: ${item.title}`;
      li.append(strong, ` (${dueLabel(item.days)})`);
      list.append(li);
    }
    document.querySelector("#dueSoonCount").textContent =
      `${items.length} assignment${items.length === 1 ? "" : "s"} due in the next ${DUE_SOON_DAYS} days`;
    banner.hidden = false;
  } catch (err) {
    // The banner is optional, so a network error just leaves it hidden.
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { daysUntil, dueSoon, dueLabel }; // for the Mocha unit tests
} else {
  showDueSoonBanner();
}
