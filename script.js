const form = document.querySelector("#expense-form");
const list = document.querySelector("#list");
const totalText = document.querySelector("#total");
const clearButton = document.querySelector("#clear");
const message = document.querySelector("#message");

let expenses = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem("expenses")) ?? [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function show() {
  list.replaceChildren();
  let total = 0;

  for (const expense of expenses) {
    const item = document.createElement("li");
    item.className = "row";

    const title = document.createElement("span");
    title.textContent = expense.title;

    const amount = document.createElement("strong");
    amount.textContent = `$${expense.amount}`;

    item.append(title, amount);
    list.append(item);
    total = total + expense.amount;
  }

  totalText.textContent = total;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const title = data.get("title").trim();
  const amount = Number(data.get("amount"));
  const category = data.get("category");

  if (title === "") {
    message.textContent = "Please write what you bought.";
    return;
  }
  if (!Number.isInteger(amount) || amount < 1) {
    message.textContent = "Please write a whole amount, like 25.";
    return;
  }

  expenses.push({ title, amount, category });
  message.textContent = `Added ${title}.`;
  form.reset();
  save();
  show();
});

clearButton.addEventListener("click", () => {
  expenses = [];
  message.textContent = "The list is empty now.";
  save();
  show();
});

show();

async function showTip() {
  const tip = document.querySelector("#tip");
  try {
    const response = await fetch("tips.json");
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const tips = await response.json();
    const number = Math.floor(Math.random() * tips.length);
    tip.textContent = tips[number];
  } catch (error) {
    console.error(error);
    tip.textContent = "No tip today. Please try again later.";
  }
}

showTip();