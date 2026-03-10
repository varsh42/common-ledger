import type { Expense } from '../../models/Expense.ts';
import { ExpenseType } from '../../types/ExpenseType.ts';

export const MOCK_EXPENSES: Expense[] = [
    {
        id: 1,
        description: 'Office Supplies',
        amount: 50.00,
        dateIncurred: new Date('2024-03-01'),
        datePaid: new Date('2024-03-05'),
        ExpenseType: ExpenseType.DIRECT_PAYMENT,
        Vendor: 'Staples',
        Category: 'Supplies',
        Amount: 50.00,
        Claimant: 'John Doe'
    },
    {
        id: 2,
        description: 'Client Lunch',
        amount: 75.45,
        dateIncurred: new Date('2024-03-02'),
        datePaid: null,
        ExpenseType: ExpenseType.REIMBURSEMENT,
        Vendor: 'The Local Bistro',
        Category: 'Entertainment',
        Amount: 75.45,
        Claimant: 'Jane Smith'
    },
    {
        id: 3,
        description: 'Cloud Hosting Subscription',
        amount: 120.00,
        dateIncurred: new Date('2024-03-10'),
        datePaid: new Date('2024-03-12'),
        ExpenseType: ExpenseType.INVOICE,
        Vendor: 'AWS',
        Category: 'Software',
        Amount: 120.00,
        Claimant: 'Dev Team'
    }
];
