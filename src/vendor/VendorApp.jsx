import { Navigate, Route, Routes } from "react-router-dom";
import { Provider, useSelector } from "react-redux";
import VendorStore from "./redux/VendorStore";
import VendorLayout from "./layout/VendorLayout";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import CustomersPage from "./pages/CustomersPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ReviewsPage from "./pages/ReviewsPage";
import SettingsPage from "./pages/SettingsPage";

const readStoredUser = () => {
    try {
        return JSON.parse(sessionStorage.getItem("user") || "null");
    } catch {
        return null;
    }
};

// Mounted at /vendor/* in the main App.jsx. Uses its own Redux store.
export default function VendorApp() {
    const login = useSelector((state) => state.vendor.login);
    const user = login.logindata?.role ? login.logindata : readStoredUser();
    const hasApprovedVendorSession = Boolean(
        sessionStorage.getItem("token")
        && sessionStorage.getItem("vendorSession") === "true"
        && user?.role === "vendor"
        && user?.is_active === true
        && user?.status === "Active"
    );

    if (!hasApprovedVendorSession) {
        return <Navigate to="/vendor-login" replace />;
    }

    return (
        <Provider store={VendorStore}>
            <Routes>
                <Route element={<VendorLayout vendor={user} />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="customers" element={<CustomersPage />} />
                    <Route path="analytics" element={<AnalyticsPage />} />
                    <Route path="reviews" element={<ReviewsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="*" element={<Navigate to="/vendor" replace />} />
                </Route>
            </Routes>
        </Provider>
    );
}
