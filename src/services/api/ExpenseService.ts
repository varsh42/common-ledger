import 'dotenv/config';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

export async function fetchExpenses() {
    const response = await fetch(`${API_BASE_URL}/api/expenses`);
    if (!response.ok) {
        throw new Error('Failed to fetch expenses');
    }
    return await response.json();
}
