import {ExpenseType} from '../types/ExpenseType.ts';

export interface Expense {
    id: number,
    description: string,
    amount: number,
    dateIncurred: Date,
    datePaid: Date | null,
    ExpenseType: ExpenseType,
    Vendor: string,
    Category: string,
    Amount: number,
    Claimant: string,
    budgetItem: string,
    fundingSource: string
}
