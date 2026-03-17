import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateExpense } from '../services/api/ExpenseService.ts';
import type { Expense } from '../models/Expense.ts';
import { ExpenseType } from '../types/ExpenseType.ts';
import {
  Tag,
  User,
  Building2,
  FileText,
  DollarSign,
  Briefcase,
  PieChart,
  Wallet,
  Edit2
} from 'lucide-react';
import './ExpenseForm.css';

// 1. Validation Schema
const expenseSchema = z.object({
    description: z.string().min(3, "Min 3 characters").max(100),
    amount: z.number({
        required_error: "Required",
        invalid_type_error: "Must be a number"
    }).min(0.01, "Must be > 0"),
    Vendor: z.string().min(1, "Required"),
    Category: z.string().min(1, "Required"),
    Claimant: z.string().min(1, "Required"),
    ExpenseType: z.enum(Object.values(ExpenseType) as [string, ...string[]]),
    budgetItem: z.string().min(1, "Required"),
    fundingSource: z.string().min(1, "Required")
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;

interface ExpenseFormProps {
    expense: Expense;
}

export function ExpenseForm({ expense }: ExpenseFormProps) {
    const queryClient = useQueryClient();
    const [isEditing, setIsEditing] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<ExpenseFormData>({
        resolver: zodResolver(expenseSchema),
        defaultValues: {
            description: expense.description,
            amount: expense.amount,
            Vendor: expense.Vendor,
            Category: expense.Category,
            Claimant: expense.Claimant,
            ExpenseType: expense.ExpenseType,
            budgetItem: expense.budgetItem,
            fundingSource: expense.fundingSource
        }
    });

    const updateMutation = useMutation({
        mutationFn: (data: ExpenseFormData) =>
            updateExpense(expense.id, data as Partial<Expense>),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["expenses"] });
            setIsEditing(false);
        }
    });

    // Keep form values in sync with server data when not editing
    useEffect(() => {
        if (!isEditing) {
            reset(expense);
        }
    }, [expense, reset, isEditing]);

    const onSubmit = async (data: ExpenseFormData) => {
        try {
            await updateMutation.mutateAsync(data);
        } catch (err) {
            console.error("Failed to save:", err);
        }
    };

    const handleCancel = () => {
        reset(expense);
        setIsEditing(false);
    };

    // Shared Fields Layout
    const renderFields = () => (
        <div className="form-grid">
            <div className="form-item">
                <label className="form-label"><FileText size={14} /> Description</label>
                <input
                    {...register("description")}
                    className={`form-input ${!isEditing ? 'read-only' : ''}`}
                    readOnly={!isEditing}
                />
                {isEditing && errors.description && <span className="form-error">{errors.description.message}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-item">
                    <label className="form-label"><DollarSign size={14} /> Amount</label>
                    <input
                        type={isEditing ? "number" : "text"}
                        step="0.01"
                        {...register("amount", { valueAsNumber: true })}
                        className={`form-input amount ${!isEditing ? 'read-only' : ''}`}
                        readOnly={!isEditing}
                        value={!isEditing ? `$${expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : undefined}
                    />
                    {isEditing && errors.amount && <span className="form-error">{errors.amount.message}</span>}
                </div>
                <div className="form-item">
                    <label className="form-label"><Briefcase size={14} /> Type</label>
                    {isEditing ? (
                        <select {...register("ExpenseType")} className="form-input">
                            {Object.values(ExpenseType).map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    ) : (
                        <input
                            value={expense.ExpenseType}
                            className="form-input read-only"
                            readOnly
                        />
                    )}
                </div>
            </div>

            <div className="form-item">
                <label className="form-label"><Building2 size={14} /> Vendor</label>
                <input
                    {...register("Vendor")}
                    className={`form-input ${!isEditing ? 'read-only' : ''}`}
                    readOnly={!isEditing}
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-item">
                    <label className="form-label"><Tag size={14} /> Category</label>
                    <input
                        {...register("Category")}
                        className={`form-input ${!isEditing ? 'read-only' : ''}`}
                        readOnly={!isEditing}
                    />
                </div>
                <div className="form-item">
                    <label className="form-label"><User size={14} /> Claimant</label>
                    <input
                        {...register("Claimant")}
                        className={`form-input ${!isEditing ? 'read-only' : ''}`}
                        readOnly={!isEditing}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-item">
                    <label className="form-label"><PieChart size={14} /> Budget Item</label>
                    <input
                        {...register("budgetItem")}
                        className={`form-input ${!isEditing ? 'read-only' : ''}`}
                        readOnly={!isEditing}
                    />
                </div>
                <div className="form-item">
                    <label className="form-label"><Wallet size={14} /> Funding Source</label>
                    <input
                        {...register("fundingSource")}
                        className={`form-input ${!isEditing ? 'read-only' : ''}`}
                        readOnly={!isEditing}
                    />
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ width: '100%' }}>
            <div className="expense-form">
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ margin: 0, border: 'none', padding: 0 }}>
                        {isEditing ? "Edit Transaction" : "Transaction Info"}
                    </h2>
                </div>

                {isEditing ? (
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {renderFields()}
                        <div className="form-actions">
                            <button type="submit" disabled={updateMutation.isPending} style={{ flex: 1, height: '3rem', fontSize: '1rem' }}>
                                {updateMutation.isPending ? "Saving..." : "Save Changes"}
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                style={{ flex: 1, height: '3rem', fontSize: '1rem', backgroundColor: 'var(--color-bean)' }}
                            >
                                Discard
                            </button>
                        </div>
                    </form>
                ) : (
                    <div>
                        {renderFields()}
                        <div className="form-actions">
                            <button type="button" className="edit-btn" onClick={() => setIsEditing(true)}>
                                <Edit2 size={18} /> Edit Transaction
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {updateMutation.isError && (
                <div style={{ color: 'var(--color-cherry)', marginTop: '1.5rem', fontSize: '0.85rem', fontWeight: 600, padding: '1rem', background: 'rgba(209, 3, 0, 0.05)', borderRadius: '8px', border: '1px solid rgba(209, 3, 0, 0.1)' }}>
                    Failed to save: {(updateMutation.error as Error).message}
                </div>
            ) }
        </div>
    );
}
