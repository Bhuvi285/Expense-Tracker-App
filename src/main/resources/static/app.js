
// ============================================
// 1. Application Configuration
// ============================================

const API_URL = "/api/expenses";

let notificationTimeout;


// ============================================
// 2. Selecting HTML Elements
// ============================================

const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseIdInput = document.getElementById("expenseId");

const expensesTableBody = document.getElementById("expensesTableBody");
const totalAmountElement = document.getElementById("totalAmount");
const expenseCountElement = document.getElementById("expenseCount");
const emptyState = document.getElementById("emptyState");

const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const formHeading = document.getElementById("formHeading");
const notification = document.getElementById("notification");


// ============================================
// 3. Get Expense Form Data
// ============================================

function getExpenseFormData() {
    return {
        title: titleInput.value,
        amount: Number(amountInput.value),
        category: categoryInput.value
    };
}


// ============================================
// 4. Load All Expenses (GET API)
// ============================================

async function loadExpenses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch expenses");
        }

        const expenses = await response.json();

        renderExpenses(expenses);
        updateDashboardStats(expenses);

    } catch (error) {
        console.error("Error loading expenses:", error);
        showNotification(error.message, "error");
    }
}


// ============================================
// 5. Render Expenses in HTML Table
// ============================================

function renderExpenses(expenses) {
    expensesTableBody.innerHTML = "";

    if (expenses.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    expenses.forEach(expense => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = expense.id;

        const titleCell = document.createElement("td");
        titleCell.textContent = expense.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;

        const amountCell = document.createElement("td");
        amountCell.textContent = `₹${Number(expense.amount).toFixed(2)}`;

        const actionsCell = document.createElement("td");


        // Edit Button
        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editExpense(expense);
        });


        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteExpense(expense.id);
        });


        // Append Buttons to Actions Cell
        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);


        // Append Cells to Row
        row.appendChild(idCell);
        row.appendChild(titleCell);
        row.appendChild(categoryCell);
        row.appendChild(amountCell);
        row.appendChild(actionsCell);

        expensesTableBody.appendChild(row);
    });
}


// ============================================
// 6. Edit Expense
// ============================================

function editExpense(expense) {

    expenseIdInput.value = expense.id;

    titleInput.value = expense.title;
    amountInput.value = expense.amount;
    categoryInput.value = expense.category;

    formHeading.textContent = "Edit Expense";
    submitButton.textContent = "Update Expense";

    cancelEditButton.hidden = false;

    expenseForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ============================================
// 7. Update Expense (PUT API)
// ============================================

async function updateExpense(id, expenseData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expenseData)
        });

        if (!response.ok) {
            const errorData = await response.json();

            const errorMessage = errorData.validationErrors
                ? errorData.validationErrors.join(", ")
                : errorData.message || "Failed to update expense";

            throw new Error(errorMessage);
        }

        const updatedExpense = await response.json();

        console.log("Expense updated:", updatedExpense);

        expenseForm.reset();
        resetForm();

        await loadExpenses();

        showNotification("Expense updated successfully!", "success");

    } catch (error) {
        console.error("Error updating expense:", error);
        showNotification(error.message, "error");
    }
}


// ============================================
// 8. Delete Expense (DELETE API)
// ============================================

async function deleteExpense(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            let errorMessage = "Failed to delete expense";

            try {
                const errorData = await response.json();
                errorMessage = errorData.message || errorMessage;
            } catch {
                // Response may not contain JSON.
            }

            throw new Error(errorMessage);
        }

        console.log("Expense deleted. ID:", id);

        await loadExpenses();

        showNotification("Expense deleted successfully!", "success");

    } catch (error) {
        console.error("Error deleting expense:", error);
        showNotification(error.message, "error");
    }
}


// ============================================
// 9. Reset Form
// ============================================

function resetForm() {

    expenseIdInput.value = "";

    formHeading.textContent = "Add New Expense";
    submitButton.textContent = "Add Expense";

    cancelEditButton.hidden = true;
}


// ============================================
// 10. Update Dashboard Statistics
// ============================================

function updateDashboardStats(expenses) {

    const totalSpent = expenses.reduce((total, expense) => {
        return total + Number(expense.amount);
    }, 0);

    totalAmountElement.textContent = `₹${totalSpent.toFixed(2)}`;

    expenseCountElement.textContent = expenses.length;
}


// ============================================
// 11. Handle Form Submission (POST / PUT)
// ============================================

async function handleFormSubmit(event) {

    event.preventDefault();

    const expenseData = getExpenseFormData();
    const expenseId = expenseIdInput.value;


    // If ID exists, update the existing expense
    if (expenseId) {
        await updateExpense(expenseId, expenseData);
        return;
    }


    // Otherwise, create a new expense
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expenseData)
        });

        if (!response.ok) {
            const errorData = await response.json();

            const errorMessage = errorData.validationErrors
                ? errorData.validationErrors.join(", ")
                : errorData.message || "Failed to create expense";

            throw new Error(errorMessage);
        }

        const savedExpense = await response.json();

        console.log("Expense created:", savedExpense);

        expenseForm.reset();

        await loadExpenses();

        showNotification("Expense added successfully!", "success");

    } catch (error) {
        console.error("Error creating expense:", error);
        showNotification(error.message, "error");
    }
}


// ============================================
// 12. Show Notifications
// ============================================

function showNotification(message, type = "success") {

    notification.textContent = message;

    notification.className = `notification ${type}`;

    notification.hidden = false;

    clearTimeout(notificationTimeout);

    notificationTimeout = setTimeout(() => {
        notification.hidden = true;
    }, 3000);
}


// ============================================
// 13. Event Listeners
// ============================================

// Form submission
expenseForm.addEventListener("submit", handleFormSubmit);


// Cancel editing
cancelEditButton.addEventListener("click", () => {

    expenseForm.reset();

    resetForm();
});


// ============================================
// 14. Initial Application Loading
// ============================================

loadExpenses();
