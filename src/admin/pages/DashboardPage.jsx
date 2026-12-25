import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import PageHeader from "../components/common/PageHeader";
import DashboardDateRangePicker from "../components/common/DashboardDateRangePicker";
import ErrorBanner from "../components/common/ErrorBanner";
import StatsGrid from "../components/dashboard/StatsGrid";
import RevenueOverview from "../components/dashboard/RevenueOverview";
import TopCategories from "../components/dashboard/TopCategories";
import PendingApprovals from "../components/dashboard/PendingApprovals";
import { fetchTopCategories, fetchRevenueStats, fetchWeeklyRevenue } from "../redux/slices/DashboardSlice";
import { decideApproval, fetchApprovals } from "../redux/slices/ApprovalsSlice";

const toDateInputValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const getLast90Days = () => {
    const to = new Date();
    to.setHours(0, 0, 0, 0);
    const from = new Date(to);
    from.setDate(from.getDate() - 89);
    return { from: toDateInputValue(from), to: toDateInputValue(to), preset: "90d" };
};

export default function DashboardPage() {
    const dispatch = useDispatch();
    const [period, setPeriod] = useState(getLast90Days);

    const {
        stats,
        categories,
        categoriesLoading,
        categoriesError,
        statsLoading,
        statsError,
        weeklyRevenue,
        weeklyRevenueLoading,
        weeklyRevenueError,
    } = useSelector((s) => s.dashboard);
    const approvals = useSelector((s) => s.approvals);

    useEffect(() => {
        dispatch(fetchTopCategories());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchRevenueStats({ from: period.from, to: period.to }));
    }, [dispatch, period.from, period.to]);

    useEffect(() => {
        dispatch(fetchWeeklyRevenue());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchApprovals());
    }, [dispatch]);

    const handleApproval = async (vendor, status) => {
        const result = await dispatch(decideApproval({ id: vendor.id, status }));
        if (decideApproval.fulfilled.match(result)) {
            toast.success(`${vendor.shop} ${status.toLowerCase()}`);
        } else {
            toast.error(result.payload || "Could not update vendor application");
        }
    };

    const applyDateRange = (nextPeriod) => {
        setPeriod(nextPeriod);
    };

    return (
        <>
            <PageHeader title="Platform Overview" subtitle="Monitor your grocery marketplace performance and activities.">
                <DashboardDateRangePicker
                    from={period.from}
                    to={period.to}
                    preset={period.preset}
                    onApply={applyDateRange}
                />
            </PageHeader>

            <div className="space-y-6">
                <ErrorBanner
                    message={statsError}
                    onRetry={() => dispatch(fetchRevenueStats({ from: period.from, to: period.to }))}
                />
                <StatsGrid stats={stats} loading={statsLoading} />
                <ErrorBanner
                    message={weeklyRevenueError}
                    onRetry={() => dispatch(fetchWeeklyRevenue())}
                />

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <RevenueOverview data={weeklyRevenue} loading={weeklyRevenueLoading} />
                    </div>
                    <TopCategories
                        categories={categories}
                        loading={categoriesLoading}
                        error={categoriesError}
                        onRetry={() => dispatch(fetchTopCategories())}
                    />
                </div>

                <PendingApprovals
                    rows={approvals.list}
                    loading={approvals.loading}
                    updatingIds={approvals.updatingIds}
                    onApprove={(vendor) => handleApproval(vendor, "Approved")}
                    onReject={(vendor) => handleApproval(vendor, "Rejected")}
                />
            </div>
        </>
    );
}
