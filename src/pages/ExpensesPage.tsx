import {useEffect, useState} from "react";
import type {Expense} from "../models/Expense.ts";
import { Link, Outlet } from 'react-router-dom';
import { fetchExpenses as getExpenses } from '../services/api/ExpenseService.ts';
import ExpenseTable from '../components/ExpenseTable.tsx';
import { ArrowLeft } from 'lucide-react';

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
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '1rem' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--color-bean)' }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
            <h1 style={{ textAlign: 'left', marginBottom: '1.5rem', color: 'var(--color-cherry)' }}>Expenses</h1>
            {loading && <div>Loading...</div>}
            {!loading && <ExpenseTable expenses={expenses} />}
            <div style={{ marginTop: '2rem' }}>
                <Outlet />
            </div>
        </div>
    );
}

export default ExpensesPage;
