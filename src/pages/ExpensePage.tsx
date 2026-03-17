import { useParams } from "react-router-dom";
import { fetchExpenseById } from '../services/api/ExpenseService.ts';
import { ExpenseForm } from '../components/ExpenseForm.tsx';
import { useQuery } from '@tanstack/react-query';

function ExpensePage() {
    const params = useParams<{ expenseId: string }>();

    const { data: expense, isLoading, error } = useQuery({
        queryKey: ["expenses", params.expenseId],
        queryFn: () => fetchExpenseById(parseInt(String(params.expenseId))),
        enabled: !!params.expenseId,
    });

    if (isLoading) return <div style={{ paddingTop: '2rem' }}>Loading...</div>;
    if (error) return <div style={{ paddingTop: '2rem' }}>Error: {(error as Error).message}</div>;
    if (!expense) return <div style={{ paddingTop: '2rem' }}>No expense found.</div>;

    return (
        <div style={{ width: '100%' }}>
            <ExpenseForm expense={expense} />
        </div>
    );
}

export default ExpensePage;
