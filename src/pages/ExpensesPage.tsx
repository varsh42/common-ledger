import {useEffect, useState} from "react";
import type {Expense} from "../models/Expense.ts";
import { Link, Outlet } from 'react-router-dom';
import { fetchExpenses as getExpenses } from '../services/api/ExpenseService.ts';

function ExpensesPage() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>();

    useEffect(() => {
        const loadExpenses = async () => {
            setLoading(true);
            try {
                const data = await getExpenses();
                setExpenses(data as Expense[]);
            } catch (error: unknown) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }
        void loadExpenses();
    }, []);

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
                            {expense.description} - ${expense.amount}
                        </Link>
                    </div>
                );
            })}
            <Outlet />
        </div>
    );
}

export default ExpensesPage;
