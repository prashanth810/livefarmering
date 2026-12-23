import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getRevenueStats, getTopCategories, getWeeklyRevenue } from "../../services/AdminApi";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const fetchTopCategories = createAsyncThunk("admin/dashboard/fetchTopCategories", async (_, { rejectWithValue }) => {
    try {
        const response = await getTopCategories();
        return response.data.data;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error));
    }
});

export const fetchRevenueStats = createAsyncThunk(
    "admin/dashboard/fetchRevenueStats",
    async (period, { rejectWithValue }) => {
        try {
            const res = await getRevenueStats(period);
            return res.data.data;
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

export const fetchWeeklyRevenue = createAsyncThunk(
    "admin/dashboard/fetchWeeklyRevenue",
    async (_, { rejectWithValue }) => {
        try {
            const res = await getWeeklyRevenue();
            return res.data.data;
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

const toStats = (data) => [
    { key: "revenue", label: "Total Revenue", value: data.totalRevenue, format: "currency", change: data.changes?.totalRevenue },
    { key: "orders", label: "Total Orders", value: data.totalOrders, format: "number", change: data.changes?.totalOrders },
    { key: "users", label: "Total Users", value: data.totalUsers, format: "number", change: data.changes?.totalUsers },
    { key: "vendors", label: "Active Vendors", value: data.activeVendors, format: "number", change: data.changes?.activeVendors },
];

const DashboardSlice = createSlice({
    name: "adminDashboard",
    initialState: {
        stats: [],
        categories: [],
        categoriesLoading: false,
        categoriesError: null,
        categoriesRequestId: null,
        statsLoading: false,
        statsError: null,
        statsRequestId: null,
        weeklyRevenue: null,
        weeklyRevenueLoading: false,
        weeklyRevenueError: null,
        weeklyRevenueRequestId: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTopCategories.pending, (state, action) => {
                state.categoriesLoading = true;
                state.categoriesError = null;
                state.categoriesRequestId = action.meta.requestId;
            })
            .addCase(fetchTopCategories.fulfilled, (state, action) => {
                if (state.categoriesRequestId !== action.meta.requestId) return;
                state.categoriesLoading = false;
                state.categories = Array.isArray(action.payload) ? action.payload.slice(0, 5) : [];
                state.categoriesRequestId = null;
            })
            .addCase(fetchTopCategories.rejected, (state, action) => {
                if (state.categoriesRequestId !== action.meta.requestId) return;
                state.categoriesLoading = false;
                state.categoriesError = action.payload;
                state.categoriesRequestId = null;
            })
            .addCase(fetchRevenueStats.pending, (state, action) => {
                state.statsLoading = true;
                state.statsError = null;
                state.statsRequestId = action.meta.requestId;
            })
            .addCase(fetchRevenueStats.fulfilled, (state, action) => {
                if (state.statsRequestId !== action.meta.requestId) return;
                state.statsLoading = false;
                state.stats = toStats(action.payload);
                state.statsRequestId = null;
            })
            .addCase(fetchRevenueStats.rejected, (state, action) => {
                if (state.statsRequestId !== action.meta.requestId) return;
                state.statsLoading = false;
                state.statsError = action.payload;
                state.statsRequestId = null;
            })
            .addCase(fetchWeeklyRevenue.pending, (state, action) => {
                state.weeklyRevenueLoading = true;
                state.weeklyRevenueError = null;
                state.weeklyRevenueRequestId = action.meta.requestId;
            })
            .addCase(fetchWeeklyRevenue.fulfilled, (state, action) => {
                if (state.weeklyRevenueRequestId !== action.meta.requestId) return;
                state.weeklyRevenueLoading = false;
                state.weeklyRevenue = action.payload;
                state.weeklyRevenueRequestId = null;
            })
            .addCase(fetchWeeklyRevenue.rejected, (state, action) => {
                if (state.weeklyRevenueRequestId !== action.meta.requestId) return;
                state.weeklyRevenueLoading = false;
                state.weeklyRevenueError = action.payload;
                state.weeklyRevenueRequestId = null;
            });
    },
});

export default DashboardSlice.reducer;
