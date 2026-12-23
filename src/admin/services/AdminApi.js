import { adminApi, authAdminApi, ADMIN_USE_MOCK, PAYMENT_API_URL } from "./AdminBaseUrl";
import {
    mockAnalytics,
    mockApprovals,
    mockProducts,
    mockOrders,
    mockUsers,
} from "../constants/mockData";
const base = "/api/auth/v1";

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

export const getAnalytics = (range = "30d") =>
    ADMIN_USE_MOCK ? mock(mockAnalytics) : adminApi.get(`${base}/analytics`, { params: { range } });

// ---- vendors ----
export const getVendors = ({ status = "All", page = 1, ...params } = {}) =>
    authAdminApi.get(`${base}/vendor/list`, {
        params: { ...params, status, page },
    });

// ---- vendor approvals ----
export const getApprovals = () =>
    ADMIN_USE_MOCK ? mock(mockApprovals) : adminApi.get(`${base}/vendors/approvals`);

export const patchApproval = ({ id, status }) =>
    ADMIN_USE_MOCK ? mock({ id, status }, 250) : adminApi.patch(`${base}/vendors/approvals/${id}`, { status });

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
