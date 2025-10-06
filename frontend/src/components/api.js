const API_URL = "http://localhost:8080/api/expenses";

// GET all expenses
export const getExpenses = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// POST create expense
export const createExpense = async (expense) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  return res.json();
};

// PUT update expense
export const updateExpense = async (id, expense) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  return res.json();
};

// DELETE expense
export const deleteExpense = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
