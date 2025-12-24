import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/axios";
import { API_CONFIG } from "../../config/api.config";

/* ======================
   THUNKS
====================== */

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data) => {
    const res = await api.post(API_CONFIG.AUTH.LOGIN, data);
    return res.data; // { accessToken }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data) => {
    const res = await api.post(API_CONFIG.AUTH.REGISTER, data);
    return res.data; // { accessToken }
  }
);

export const fetchMe = createAsyncThunk(
  "auth/me",
  async () => {
    const res = await api.get("/auth/me");
    return res.data;
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    await api.post("/auth/logout");
  }
);

/* ======================
   SLICE
====================== */

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    accessToken: null,
    loading: false,
  },
  reducers: {
    setAccessToken(state, action) {
      state.accessToken = action.payload;
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* LOGIN */
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
        state.loading = false;
      })

      /* REGISTER */
      .addCase(registerUser.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
      })

      /* FETCH ME */
      .addCase(fetchMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null;
        state.loading = false;
      })

      /* LOGOUT */
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
      });
  },
});

export const { logout, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
