import { Expense } from "@/features/expense/types";
import api from "@/api/client";

export const fetchExpensesApi = async (): Promise<Expense[]> => {
    const res = await api.get<Expense[]>('/expenses')
    return res.data
}

export const createExpenseApi = async (
    payload: Omit<Expense, 'id'>
): Promise<Expense> => {
    const res = await api.post<Expense>('/expenses', payload)
    return res.data
}

export const updateExpenseApi = async (
    id: string, 
    payload: Partial<Expense>
): Promise<Expense> => {
    const res = await api.put<Expense>(`/expenses/${id}`, payload)
    return res.data
}

export const deleteExpenseApi = async (
    id: string
): Promise<void> => {
    await api.delete(`/expenses/${id}`)
}