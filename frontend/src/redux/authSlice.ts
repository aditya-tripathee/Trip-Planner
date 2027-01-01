import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
    id: string;
    name: string | null;
    email: string;
    photoUrl: string | null;
    role: "USER" | "ADMIN";
    tripCoins: number;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;

};


const initialState = {
    user: null,
    isAuthenticated: false,
    loading: true,

}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state: AuthState, action: PayloadAction<User | null>) => {
            state.user = action.payload;
            state.isAuthenticated = Boolean(action.payload);
            state.loading = false;
        },
        setLoading: (state: AuthState, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        logoutUser: (state: AuthState) => {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
        }
    }
});

export const { setUser, setLoading, logoutUser } = authSlice.actions;
export const authReducer = authSlice.reducer;
