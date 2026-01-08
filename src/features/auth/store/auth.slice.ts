import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    isLoading: boolean;
}

const initialState: AuthState = {
    isAuthenticated: false,
    token: null,
    isLoading: true,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        restoreToken(state, action: PayloadAction<string | null>){
            state.isAuthenticated = !!action.payload;
            state.token = action.payload;
            state.isLoading = false;
        },
        loginSuccess(state, action: PayloadAction<string>){
            state.isAuthenticated = true;
            state.token = action.payload;
        },
        logout(state){
            state.isAuthenticated = false;
            state.token = null;
        },
    },
})

export const { restoreToken,loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;