import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    getCategorySalesAnalytics,
    getCustomerGrowthAnalytics,
    getPaymentAnalytics,
    getRevenueOrdersAnalytics,
    getTopVendorsAnalytics,
} from "../../services/AdminApi";
import { getErrorMessage } from "../../utils/getErrorMessage";

const chartApis = [
    ["revenueOrders", getRevenueOrdersAnalytics],
    ["userGrowth", getCustomerGrowthAnalytics],
    ["categoryShare", getCategorySalesAnalytics],
    ["topVendors", getTopVendorsAnalytics],
];

export const fetchAnalyticsCharts = createAsyncThunk(
    "admin/analytics/fetchCharts",
    async (period) => {
        const results = await Promise.allSettled(
            chartApis.map(([, getData]) => getData(period))
        );
        const data = {};
        const chartErrors = {};
        const errors = [];

        results.forEach((result, index) => {
            const [key] = chartApis[index];
            if (result.status === "fulfilled" && Array.isArray(result.value?.data?.data)) {
                data[key] = result.value.data.data;
            } else if (result.status === "rejected") {
                chartErrors[key] = getErrorMessage(result.reason);
                errors.push(chartErrors[key]);
            } else {
                chartErrors[key] = "Analytics service returned an unexpected chart response.";
                errors.push(chartErrors[key]);
            }
        });

        return {
            data,
            chartErrors,
            error: errors.length ? [...new Set(errors)].join(" ") : null,
        };
    }
);

export const fetchPaymentAnalytics = createAsyncThunk(
    "admin/analytics/fetchPaymentKpis",
    async (period, { rejectWithValue }) => {
        try {
            const res = await getPaymentAnalytics(period);
            if (!Array.isArray(res.data?.data?.kpis)) {
                return rejectWithValue("Analytics service returned an unexpected KPI response.");
            }
            return res.data.data.kpis;
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

const AnalyticsSlice = createSlice({
    name: "adminAnalytics",
    initialState: {
        kpis: [],
        revenueOrders: [],
        userGrowth: [],
        categoryShare: [],
        topVendors: [],
        loading: false,
        error: null,
        chartErrors: {},
        kpiLoading: false,
        kpiError: null,
        kpiLoaded: false,
        chartRequestId: null,
        kpiRequestId: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnalyticsCharts.pending, (state, action) => {
                state.loading = true;
                state.error = null;
                state.chartErrors = {};
                state.chartRequestId = action.meta.requestId;
                state.revenueOrders = [];
                state.userGrowth = [];
                state.categoryShare = [];
                state.topVendors = [];
            })
            .addCase(fetchAnalyticsCharts.fulfilled, (state, action) => {
                if (action.meta.requestId !== state.chartRequestId) return;
                Object.assign(state, action.payload.data);
                state.loading = false;
                state.error = action.payload.error;
                state.chartErrors = action.payload.chartErrors;
                state.chartRequestId = null;
            })
            .addCase(fetchAnalyticsCharts.rejected, (state, action) => {
                if (action.meta.requestId !== state.chartRequestId) return;
                const message = getErrorMessage(action.error);
                state.loading = false;
                state.error = message;
                state.chartErrors = Object.fromEntries(
                    chartApis.map(([key]) => [key, message])
                );
                state.chartRequestId = null;
            })
            .addCase(fetchPaymentAnalytics.pending, (state, action) => {
                state.kpiLoading = true;
                state.kpiError = null;
                state.kpiLoaded = false;
                state.kpis = [];
                state.kpiRequestId = action.meta.requestId;
            })
            .addCase(fetchPaymentAnalytics.fulfilled, (state, action) => {
                if (action.meta.requestId !== state.kpiRequestId) return;
                state.kpiLoading = false;
                state.kpis = action.payload;
                state.kpiLoaded = true;
                state.kpiRequestId = null;
            })
            .addCase(fetchPaymentAnalytics.rejected, (state, action) => {
                if (action.meta.requestId !== state.kpiRequestId) return;
                state.kpiLoading = false;
                state.kpiError = action.payload;
                state.kpiLoaded = true;
                state.kpiRequestId = null;
            });
    },
});

export default AnalyticsSlice.reducer;
