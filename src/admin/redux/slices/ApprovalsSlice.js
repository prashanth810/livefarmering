import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getApprovals, patchApproval } from "../../services/AdminApi";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const fetchApprovals = createAsyncThunk("admin/approvals/fetch", async (_, { rejectWithValue }) => {
    try {
        const res = await getApprovals();
        return res.data.data;
    } catch (error) {
        return rejectWithValue(getErrorMessage(error));
    }
});

// status: "Approved" | "Rejected"
export const decideApproval = createAsyncThunk("admin/approvals/decide", async (payload, { getState, rejectWithValue }) => {
    const id = String(payload.id);
    const matchingVendor = getState().approvals.list.some((vendor) => String(vendor.id) === id);
    if (!matchingVendor) {
        return rejectWithValue("This vendor application is no longer in the list. Refresh and try again.");
    }

    try {
        const res = await patchApproval(payload);
        const approval = res.data.data;
        if (String(approval?.id) !== id) {
            return rejectWithValue("The approval response did not match the selected vendor.");
        }
        return { id, approval };
    } catch (error) {
        return rejectWithValue(getErrorMessage(error));
    }
});

const ApprovalsSlice = createSlice({
    name: "adminApprovals",
    initialState: { list: [], loading: false, error: null, updatingIds: [] },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchApprovals.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchApprovals.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchApprovals.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(decideApproval.pending, (state, action) => {
                const id = String(action.meta.arg.id);
                if (!state.updatingIds.includes(id)) state.updatingIds.push(id);
            })
            .addCase(decideApproval.fulfilled, (state, action) => {
                const id = String(action.meta.arg.id);
                const row = state.list.find((vendor) => String(vendor.id) === id);
                if (row) Object.assign(row, action.payload.approval);
                state.updatingIds = state.updatingIds.filter((updatingId) => updatingId !== id);
            })
            .addCase(decideApproval.rejected, (state, action) => {
                const id = String(action.meta.arg.id);
                state.updatingIds = state.updatingIds.filter((updatingId) => updatingId !== id);
            });
    },
});

export default ApprovalsSlice.reducer;
