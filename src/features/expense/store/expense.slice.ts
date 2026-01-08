import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Expense } from "@/features/expense/types";
import { createExpenseApi, deleteExpenseApi, fetchExpensesApi, updateExpenseApi } from "@/features/expense/services/expense.service";
import NetInfo from '@react-native-community/netinfo';
import { addToQueue } from "@/shared/utils/offlineQueue";

interface ExpenseState {
    data: Expense[];
    loading: boolean;
    error: string | null;
}

const initialState: ExpenseState = {
    data: [],
    loading: false,
    error: null,
}

export const fetchExpenses = createAsyncThunk(
    'expenses/fetch',
    async () => {
        return await fetchExpensesApi()
    }
)

export const addExpense = createAsyncThunk(
    'expense/add',
    async (payload: Omit<Expense, 'id'>) => {
        return await createExpenseApi(payload)
    }
)

export const updateExpense = createAsyncThunk(
    'expense/update',
    async (
      { id, payload }: { id: string; payload: Partial<Expense> },
      { getState }
    ) => {
      const net = await NetInfo.fetch();
  
      if (!net.isConnected) {
        await addToQueue({ type: 'UPDATE', payload: { id, payload } });
  
        const state = getState() as { expense: ExpenseState };
        const existing = state.expense.data.find(e => e.id === id);
  
        return {
          ...existing!,
          ...payload,
        } as Expense;
      }
  
      return await updateExpenseApi(id, payload);
    }
  );
  
export const deleteExpense = createAsyncThunk(
    'expense/delete',
    async (id: string) => {
        const net = await NetInfo.fetch()
        if (!net.isConnected) {
            await addToQueue({ type: 'DELETE', payload: id })
            return id
        }
        return await deleteExpenseApi(id)
    }
)

const expenseSlice = createSlice({
    name: 'expenses',
    initialState,
    reducers: {
        resetExpense(state){
            state.data = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: builder => {
        builder
            .addCase(fetchExpenses.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchExpenses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch expenses';
            })
            .addCase(fetchExpenses.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(addExpense.fulfilled, (state, action) => {
                state.data.unshift(action.payload)
            })
            .addCase(updateExpense.fulfilled, (state, action) => {
                const idx = state.data.findIndex(e => e.id === action.payload.id);
                if (idx !== -1) {
                  state.data[idx] = action.payload;
                }
              })              
              .addCase(deleteExpense.fulfilled, (state, action) => {
                state.data = state.data.filter(e => e.id !== action.payload);
              });
              
    }
})

export const { resetExpense } = expenseSlice.actions;
export default expenseSlice.reducer