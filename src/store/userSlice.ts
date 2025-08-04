import { createSlice } from '@reduxjs/toolkit';
import { User } from '../types';
interface UserState {
    user: User | null
    isAuthenticated: boolean
}

const initialState: UserState = {
    user: null,
    isAuthenticated: false
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setUserData, logout } = userSlice.actions;
export default userSlice.reducer;