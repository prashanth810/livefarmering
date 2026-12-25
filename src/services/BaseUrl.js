import axios from "axios";

const createApiClient = (baseURL) => axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

const serviceUrl = (configuredUrl, localUrl, productionUrl) =>
    configuredUrl || (import.meta.env.DEV ? localUrl : productionUrl);

const authApi     = createApiClient(serviceUrl(import.meta.env.VITE_AUTH_API_URL, "http://localhost:2000", "https://ecommerce-authservice.onrender.com"));
const productApi  = createApiClient(serviceUrl(import.meta.env.VITE_PRODUCT_API_URL, "http://localhost:2001", "https://ecommerce-productservice.onrender.com"));
const categoryApi = createApiClient(serviceUrl(import.meta.env.VITE_CATEGORY_API_URL, "http://localhost:2001", "https://ecommerce-productservice.onrender.com"));
const cartApi     = createApiClient(serviceUrl(import.meta.env.VITE_CART_API_URL, "http://localhost:2002", "https://ecommerce-cartservice.onrender.com"));
// The address service keeps its own API in both local and production environments.
const addressApi  = createApiClient(serviceUrl(import.meta.env.VITE_ADDRESS_API_URL, "http://localhost:2003", "https://ecommerce-addressservice.onrender.com"));
const configuredPaymentUrl = String(import.meta.env.VITE_ORDER_API_URL || "").trim().replace(/\/+$/, "");
const deliveryApi = createApiClient(
    serviceUrl(import.meta.env.VITE_DELIVERY_API_URL, "http://localhost:2006", "https://ecommerce-deliveryservice.onrender.com")
);
const isLiveProduction = typeof window !== "undefined"
    && window.location.hostname === "livefarmering.vercel.app";
const paymentProductionUrl = "https://ecommerce-payment-yyb2.onrender.com";
const orderApi = createApiClient(
    isLiveProduction
        ? paymentProductionUrl
        : configuredPaymentUrl || serviceUrl("", "http://localhost:2004", paymentProductionUrl)
);


const attachInterceptors = (api) => {
    api.interceptors.request.use(
        (config) => {
            const token = sessionStorage.getItem("token");

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            return config;
        },
        (error) => Promise.reject(error)
    );

    api.interceptors.response.use(
        (response) => response,
        (error) => {
            const isLoginRequest = error.config?.url?.split("?")[0].endsWith("/login");

            if (error.response?.status === 401 && !isLoginRequest) {
                sessionStorage.removeItem("token");
                sessionStorage.removeItem("vendorSession");
                window.location.href = "/login";
            }

            return Promise.reject(error);
        }
    );
};

attachInterceptors(authApi);
attachInterceptors(productApi);
attachInterceptors(categoryApi);
attachInterceptors(cartApi);
attachInterceptors(addressApi);
attachInterceptors(orderApi);
attachInterceptors(deliveryApi);


export { authApi, productApi, categoryApi, cartApi, addressApi, orderApi, deliveryApi };
export default authApi;