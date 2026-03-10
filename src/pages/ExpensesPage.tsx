import {useEffect, useState} from "react";
import type {Expense} from "../models/Expense.ts";
import { Link, Outlet } from 'react-router-dom';

function ExpensesPage() {
    const BASE_URL = 'http://localhost:8080';
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>();

    useEffect(() => {
        // Fetch expenses
        const fetchExpenses = async () => {
            setLoading(true);
            try {
                const response = await fetch(`${BASE_URL}/api/expenses`);
                const data: Expense[] = await response.json();
                setExpenses(data);
            } catch (error: unknown) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        void fetchExpenses();
    })
    if (error) {
        return <div>Something went wrong. Try again.</div>;
    }


    return (
        <div>
            <h1>Expenses</h1>
            {loading && <div>Loading...</div>}
            {expenses.map(function (expense) {
                return (
                    <div key={expense.id}>
                        <Link to={`/expenses/${expense.id}`}>
                            {expense.description} - {expense.amount}
                        </Link>
                    </div>
                );
            })}
            <Outlet />
        </div>
    );
}

export default ExpensesPage;
