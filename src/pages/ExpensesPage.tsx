import {useEffect, useState} from "react";
import type {Expense} from "../models/Expense.ts";
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { fetchExpenses as getExpenses } from '../services/api/ExpenseService.ts';
import ExpenseTable from '../components/ExpenseTable.tsx';
import { ArrowLeft, X } from 'lucide-react';
import '../components/Sidebar.css';

function ExpensesPage() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>();
    const location = useLocation();
    const navigate = useNavigate();

    // Check if we are viewing a specific expense detail
    const isShowingDetail = location.pathname !== '/expenses';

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

    const closeSidebar = () => navigate('/expenses');

    if (error) {
        return <div>Something went wrong. Try again.</div>;
    }

    return (
        <div style={{ padding: '2rem 1rem', maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ marginBottom: '1rem' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--color-bean)' }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
            <h1 style={{ textAlign: 'left', marginBottom: '1.5rem', color: 'var(--color-cherry)' }}>Expenses</h1>
            
            {loading && <div>Loading...</div>}
            
            <div style={{ width: '100%' }}>
                {!loading && <ExpenseTable expenses={expenses} />}
            </div>

            {/* Sidebar Popup / Drawer */}
            {isShowingDetail && (
                <div className="sidebar-overlay" onClick={closeSidebar}>
                    <div className="sidebar-content" onClick={(e) => e.stopPropagation()}>
                        <button className="sidebar-close" onClick={closeSidebar}>
                            <X size={24} />
                        </button>
                        <div style={{ marginTop: '1rem' }}>
                            <Outlet />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ExpensesPage;
