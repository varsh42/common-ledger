import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import { fetchExpenseById } from '../services/api/ExpenseService.ts';
import type { Expense } from '../models/Expense.ts';
import ExpenseDetails from '../components/ExpenseDetails.tsx';

function ExpensePage() {
    const params = useParams<{ expenseId: string}>();
    const [expense, setExpense] = useState<Expense | null>(null);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadExpense = async () => {
            if (!params.expenseId) return;
            setLoading(true);
            try {
                const data = await fetchExpenseById(parseInt(params.expenseId));
                setExpense(data as Expense);
            } catch (err: any) {
                setError(err.message || 'Failed to load expense');
            } finally {
                setLoading(false);
            }
        }
        void loadExpense();
    }, [params.expenseId]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!expense) return <div>No expense found.</div>;

    return (
        <div>
            <div>
                <button onClick={ () => setIsEditing(!isEditing)}>Edit</button>
            </div>
            {!isEditing && <ExpenseDetails {...expense} />}
        </div>
    );
}

export default ExpensePage;
