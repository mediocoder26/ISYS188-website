// Connect the browser-only planner to the form and the result section.
const form = document.querySelector("#career-plan");
const summary = document.querySelector("#summary");
const summaryItems = document.querySelector("#summary-items");

// Reveal the form after its submit handler is ready. No values are sent to a server.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(form);

  // A single value uses get(). The checkbox group can contain several values.
  const entries = [
    ["Role", data.get("role")],
    ["Industry", data.get("industry")],
    ["Michigan location", data.get("location")],
    ["Skill to practice", data.get("skill")],
    ["Study hours per week", data.get("hours")],
    ["Target date", data.get("date")],
    ["Portfolio project", data.get("project")],
    ["First action", data.get("action")],
    ["Work arrangement", data.get("arrangement")],
    ["Tasks to include", data.getAll("tasks").join(", ")]
  ];

  // Replace the prior summary and treat user-entered values as plain text.
  summaryItems.replaceChildren();
  for (const [label, value] of entries) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value?.trim() || "Not specified";
    summaryItems.append(term, description);
  }

  // Move keyboard focus to the new result so visitors can read it immediately.
  summary.hidden = false;
  summary.focus();
});
form.hidden = false;
