import { MOCK_EXPENSES } from './mockData.ts';
import type { Expense } from '../../models/Expense.ts';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const USE_MOCK = true;

export async function fetchExpenses(): Promise<Expense[]> {
    if (USE_MOCK) {
        // Simulate a delay for the API call
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MOCK_EXPENSES);
            }, 500);
        });
    }

    const response = await fetch(`${API_BASE_URL}/api/expenses`);
    if (!response.ok) {
        throw new Error('Failed to fetch expenses');
    }
    return await response.json();
}

export async function fetchExpenseById(id: number): Promise<Expense> {
    if (USE_MOCK) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const expense = MOCK_EXPENSES.find(e => e.id === id);
                if (expense) {
                    resolve(expense);
                } else {
                    reject(new Error(`Expense with id ${id} not found`));
                }
            }, 300);
        });
    }

    const response = await fetch(`${API_BASE_URL}/api/expenses/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch expense with id ${id}`);
    }
    return await response.json();
}

export async function updateExpense(id: number, updatedExpense: Partial<Expense>): Promise<Expense> {
    if (USE_MOCK) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const index = MOCK_EXPENSES.findIndex(e => e.id === id);
                if (index !== -1) {
                    // Update the mock data in place
                    MOCK_EXPENSES[index] = { ...MOCK_EXPENSES[index], ...updatedExpense };
                    resolve(MOCK_EXPENSES[index]);
                } else {
                    reject(new Error(`Expense with id ${id} not found`));
                }
            }, 500);
        });
    }

    const response = await fetch(`${API_BASE_URL}/api/expenses/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedExpense),
    });

    if (!response.ok) {
        throw new Error(`Failed to update expense with id ${id}`);
    }
    return await response.json();
}
