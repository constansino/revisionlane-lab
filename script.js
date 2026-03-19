const form = document.getElementById("laneForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  parked: document.getElementById("parked"),
  riskSummary: document.getElementById("riskSummary"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Landing page redesign",
  goal: "Reach approval without another full rewrite",
  items: [
    "Tighten hero headline",
    "Swap testimonial order",
    "Reduce CTA width",
    "Update legal footer line",
    "Polish internal notes",
  ].join("\n"),
  constraint: "Only one approval window remains today",
  risk: "Approval drifts and low-value edits consume the round",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildLane(values) {
  const items = toItems(values.items);
  const active = items.slice(0, 3);
  const parked = items.slice(3);

  outputs.lane.textContent =
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add revision items to generate the active lane.";

  outputs.parked.textContent =
    parked.length > 0
      ? parked.map((item) => `- ${item}`).join("\n")
      : "- No parked revisions yet.";

  outputs.riskSummary.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Revision goal: ${values.goal || "No revision goal entered yet."}`,
    `Constraint: ${values.constraint || "No constraint entered yet."}`,
    `If the revision lane stays noisy, ${values.risk || "approval quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am narrowing the current revision round into one active lane.`,
    ``,
    `Active lane: ${active.join(", ") || "no active revisions yet"}.`,
    `Parked for later: ${parked.join(", ") || "nothing parked yet"}.`,
    ``,
    `Given ${values.constraint || "current constraints"}, this is the cleanest path to protect ${values.goal || "the revision goal"} and avoid ${values.risk || "avoidable revision churn"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    items: String(data.get("items") || "").trim(),
    constraint: String(data.get("constraint") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildLane(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildLane(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildLane(sampleData);
