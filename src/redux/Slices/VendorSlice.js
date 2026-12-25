import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { handlevendorlogin, handlevendorregister } from "../Apis";
import { getUserFacingErrorMessage } from "../../utils/getUserFacingErrorMessage";


// handle regoster vendor account
export const vendorregister = createAsyncThunk("register/vendor", async (data, ThunkApi) => {
    try {
        const resopsne = await handlevendorregister(data);
        return resopsne.data;
    }
    catch (error) {
        return ThunkApi.rejectWithValue(
            error?.response?.data?.message
                || getUserFacingErrorMessage(error, "Unable to create your account. Please try again.")
        );
    }
});

// vendor login
export const handleLogin = createAsyncThunk("vendor/login", async (data, ThunkApi) => {
    try {
        const response = await handlevendorlogin(data);
        return response.data;
    }
    catch (error) {
        return ThunkApi.rejectWithValue({
            message: error?.response?.data?.message
                || getUserFacingErrorMessage(error, "Unable to sign in. Check your details and try again."),
            code: error?.response?.data?.code,
            status: error?.response?.status,
        });
    }
});

const VendorSlice = createSlice({
    name: "vendor",

    initialState: {
        register: {
            registerloading: false,
            registerdata: {},
            registererror: null,
            token: null,
        },
        login: {
            loginloading: false,
            logindata: {},
            loginerror: null,
            token: null,
        },

    },

    reducers: {
        logout: (state) => {
            state.login.token = null;
            state.login.logindata = {};
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");
            sessionStorage.removeItem("vendorSession");
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(vendorregister.pending, (state) => {
                state.register.registerloading = true;
            })
            .addCase(vendorregister.fulfilled, (state, action) => {
                state.register.registerloading = false;
                state.register.registerdata = action.payload.data;
                state.register.token = null;
            })
            .addCase(vendorregister.rejected, (state, action) => {
                state.register.registerloading = false;
                state.register.registererror = action.payload;
            })

            // vendor login 
            .addCase(handleLogin.pending, (state) => {
                state.login.loginloading = true;
                state.login.loginerror = null;
            })
            .addCase(handleLogin.fulfilled, (state, action) => {
                state.login.loginloading = false;
                state.login.logindata = action.payload.data;
                state.login.token = action.payload.token;
                sessionStorage.setItem("token", action.payload.token);
                sessionStorage.setItem("user", JSON.stringify(action.payload.data));
                sessionStorage.setItem("vendorSession", "true");
            })
            .addCase(handleLogin.rejected, (state, action) => {
                state.login.loginloading = false;
                state.login.loginerror = action.payload;
            })

    }
})

export const { logout } = VendorSlice.actions;
export default VendorSlice.reducer;