import { deliveryApi } from "./BaseUrl";

export const getCustomerDeliveryOtp = () => deliveryApi.get("/api/auth/v6/customer/delivery-otp");
