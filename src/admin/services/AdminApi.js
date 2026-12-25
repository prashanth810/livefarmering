import { adminApi, authAdminApi, ADMIN_USE_MOCK, PAYMENT_API_URL } from "./AdminBaseUrl";
import {
    mockAnalytics,
    mockApprovals,
    mockProducts,
    mockOrders,
    mockUsers,
} from "../constants/mockData";
const base = "/api/auth/v1";
const useMockApprovals = import.meta.env.VITE_ADMIN_USE_MOCK === "true";

// Returns data in the same shape axios does: { data: { data } }
const mock = (data, ms = 350) =>
    new Promise((resolve) => setTimeout(() => resolve({ data: { data } }), ms));

// ---- dashboard + analytics ----
export const getTopCategories = () =>
    adminApi.get("/api/auth/v5/payment/topcategories", {
        baseURL: PAYMENT_API_URL,
    });

export const getRevenueStats = ({ from, to }) =>
    adminApi.get("/api/auth/v5/payment/getrevenue", {
        baseURL: PAYMENT_API_URL,
        params: { from, to },
    });

export const getWeeklyRevenue = () =>
    adminApi.get("/api/auth/v5/payment/getrevenue/weekly", {
        baseURL: PAYMENT_API_URL,
    });

export const getPaymentAnalytics = (period) =>
    adminApi.get("/api/auth/v5/payment/analytics", {
        baseURL: PAYMENT_API_URL,
        params: period,
    });

export const getRevenueOrdersAnalytics = (period) =>
    adminApi.get("/api/auth/v5/payment/analytics/revenue-orders", {
        baseURL: PAYMENT_API_URL,
        params: period,
    });

export const getCustomerGrowthAnalytics = (period) =>
    adminApi.get("/api/auth/v5/payment/analytics/customer-growth", {
        baseURL: PAYMENT_API_URL,
        params: period,
    });

export const getCategorySalesAnalytics = (period) =>
    adminApi.get("/api/auth/v5/payment/analytics/category-sales", {
        baseURL: PAYMENT_API_URL,
        params: period,
    });

export const getTopVendorsAnalytics = (period) =>
    adminApi.get("/api/auth/v5/payment/analytics/top-vendors", {
        baseURL: PAYMENT_API_URL,
        params: period,
    });

export const getAnalytics = (range = "30d") =>
    ADMIN_USE_MOCK ? mock(mockAnalytics) : adminApi.get(`${base}/analytics`, { params: { range } });

// ---- vendors ----
export const getVendors = ({ status = "All", page = 1, ...params } = {}) =>
    authAdminApi.get(`${base}/vendor/list`, {
        params: { ...params, status, page },
    });

// ---- vendor approvals ----
export const getApprovals = () =>
    useMockApprovals ? mock(mockApprovals) : authAdminApi.get(`${base}/vendors/approvals`);

export const patchApproval = ({ id, status }) =>
    useMockApprovals
        ? mock({ id, status }, 250)
        : authAdminApi.patch(`${base}/vendors/approvals/${encodeURIComponent(id)}`, { status });

// ---- products ----
export const getProducts = () =>
    ADMIN_USE_MOCK ? mock(mockProducts) : adminApi.get(`${base}/products`);

export const patchProductStatus = ({ id, status }) =>
    ADMIN_USE_MOCK ? mock({ id, status }, 250) : adminApi.patch(`${base}/products/${id}/status`, { status });

// ---- orders ----
export const getOrders = () =>
    ADMIN_USE_MOCK ? mock(mockOrders) : adminApi.get(`${base}/orders`);

// ---- users ----
export const getUsers = () =>
    ADMIN_USE_MOCK ? mock(mockUsers) : adminApi.get(`${base}/users`);
