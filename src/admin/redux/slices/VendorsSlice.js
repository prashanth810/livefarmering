import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getVendors } from "../../services/AdminApi";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const fetchVendors = createAsyncThunk("admin/vendors/fetch", async (params, { rejectWithValue }) => {
    try {
        const res = await getVendors(params);
        const body = res.data;
        if (!Array.isArray(body?.data)) {
            throw new Error("The vendors response has an unexpected format.");
        }

        return {
            list: body.data.map((vendor) => ({
                id: String(vendor._id),
                shop: vendor.store_name || "",
                owner: vendor.name || "",
                email: vendor.email || "",
                profile_pic: vendor.profile_pic || "",
                category: vendor.Bussiness_category || "",
                status: vendor.status === "Suspended"
                    ? "Suspended"
                    : vendor.is_active === false ? "Inactive" : vendor.status || "Active",
            })),
            pagination: body.pagination,
        };
    } catch (error) {
        return rejectWithValue(getErrorMessage(error));
    }
});

const VendorsSlice = createSlice({
    name: "adminVendors",
    initialState: {
        list: [],
        pagination: { currentPage: 1, totalPages: 1, totalVendors: 0, limit: 10 },
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchVendors.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchVendors.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload.list;
                state.pagination = action.payload.pagination || state.pagination;
            })
            .addCase(fetchVendors.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default VendorsSlice.reducer;
