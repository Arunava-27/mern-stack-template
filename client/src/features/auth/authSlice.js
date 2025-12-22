import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/axios";
import { API_CONFIG } from "../../config/api.config";

export const loginUser = createAsyncThunk("auth/login", async (data) => {
  const res = await api.post(API_CONFIG.AUTH.LOGIN, data);
  return res.data;
});

export const registerUser = createAsyncThunk("auth/register", async (data) => {
  const res = await api.post(API_CONFIG.AUTH.REGISTER, data);
  return res.data;
});

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await api.post("/auth/logout");
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: localStorage.getItem("token"),
    loading: false,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.user.role;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("role", action.payload.user.role);
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.user.role;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("role", action.payload.user.role);
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        localStorage.removeItem("token");
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
