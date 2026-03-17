import { useState } from "react";
import { useParams } from "react-router-dom";
import { fetchExpenseById, updateExpense } from '../services/api/ExpenseService.ts';
import ExpenseDetails from '../components/ExpenseDetails.tsx';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Expense } from '../models/Expense.ts';

// 1. Separate component for the Edit Form
// This component only mounts when 'expense' is ready,
// so we can initialize useState directly from props!
function ExpenseEditForm({ 
    expense, 
    onSave, 
    onCancel, 
    isSaving 
}: { 
    expense: Expense; 
    onSave: (desc: string) => Promise<void>; 
    onCancel: () => void;
    isSaving: boolean;
}) {
    const [description, setDescription] = useState(expense.description);

    return (
        <div className="expense-details" style={{ borderLeftColor: 'var(--color-bean)' }}>
            <h2>Edit Expense</h2>
            <div className="detail-item" style={{ marginBottom: '1rem' }}>
                <label htmlFor="expense-description" className="detail-label">Description</label>
                <input 
                    id="expense-description"
                    type="text" 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ 
                        padding: '0.5rem', 
                        borderRadius: '4px', 
                        border: '1px solid #ccc',
                        width: '100%',
                        marginTop: '0.5rem',
                        fontSize: '1rem'
                    }}
                />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button 
                    onClick={() => onSave(description)} 
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button 
                    onClick={onCancel}
                    style={{ backgroundColor: 'var(--color-bean)' }}
                >
                    Cancel
                </button>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem' }}>
                Note: We are only editing the description for this tutorial.
            </p>
        </div>
    );
}

function ExpensePage() {
    const params = useParams<{ expenseId: string }>();
    const queryClient = useQueryClient();
    const [isEditing, setIsEditing] = useState(false);

    // Fetch data using useQuery
    const { data: expense, isLoading, error } = useQuery({
        queryKey: ["expenses", params.expenseId],
        queryFn: () => fetchExpenseById(parseInt(String(params.expenseId))),
        enabled: !!params.expenseId,
    });

    // Define mutation for updating
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Expense> }) => 
            updateExpense(id, data),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["expenses"] });
            setIsEditing(false);
        },
    });

    if (isLoading) return <div style={{ padding: '2rem' }}>Loading expense...</div>;
    if (error) return <div style={{ padding: '2rem' }}>Error: {(error as Error).message}</div>;
    if (!expense) return <div style={{ padding: '2rem' }}>No expense found.</div>;

    const handleSave = async (newDescription: string) => {
        try {
            await updateMutation.mutateAsync({
                id: expense.id,
                data: { description: newDescription }
            });
        } catch (err) {
            console.error("Failed to save:", err);
        }
    };

    return (
        <div style={{ padding: '2rem', borderTop: '1px solid #e2e8f0', marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                {!isEditing && (
                    <button onClick={() => setIsEditing(true)}>Edit Description</button>
                )}
            </div>

            {isEditing ? (
                <ExpenseEditForm 
                    expense={expense} 
                    onSave={handleSave} 
                    onCancel={() => setIsEditing(false)}
                    isSaving={updateMutation.isPending}
                />
            ) : (
                <ExpenseDetails {...expense} />
            )}
            
            {updateMutation.isError && (
                <div style={{ color: 'var(--color-cherry)', marginTop: '1rem' }}>
                    Error saving: {(updateMutation.error as Error).message}
                </div>
            ) }
        </div>
    );
}

export default ExpensePage;
