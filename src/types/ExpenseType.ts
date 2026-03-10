export const ExpenseType = {
    REIMBURSEMENT: "reimbursement",
    DIRECT_PAYMENT: "direct payment",
    INVOICE: "invoice",
}
export type ExpenseType =   typeof  ExpenseType[keyof typeof ExpenseType];
