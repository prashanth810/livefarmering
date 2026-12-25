import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageHeader from "../components/common/PageHeader";
import DashboardDateRangePicker from "../components/common/DashboardDateRangePicker";
import ErrorBanner from "../components/common/ErrorBanner";
import Card from "../components/common/Card";
import RevenueOrdersChart from "../components/charts/RevenueOrdersChart";
import UserGrowthChart from "../components/charts/UserGrowthChart";
import CategoryPieChart from "../components/charts/CategoryPieChart";
import TopVendorsChart from "../components/charts/TopVendorsChart";
import { fetchAnalyticsCharts, fetchPaymentAnalytics } from "../redux/slices/AnalyticsSlice";
import { formatCurrency } from "../utils/format";

const formatKpi = (k) => {
    if (k.value === null) return "—";
    return k.format === "currency" ? formatCurrency(k.value) : `${k.value}%`;
};

const ZERO_KPIS = [
    { label: "Average order value", value: 0, format: "currency" },
    { label: "Repeat customer rate", value: 0, format: "percent" },
    { label: "Order fulfilment rate", value: 0, format: "percent" },
    { label: "Cancellation rate", value: 0, format: "percent" },
];
const UNAVAILABLE_KPIS = ZERO_KPIS.map((kpi) => ({ ...kpi, value: null }));
const ANALYTICS_PRESETS = [
    { value: "today", label: "Today", days: 1 },
    { value: "7d", label: "7 Days", days: 7 },
    { value: "30d", label: "30 Days", days: 30 },
];

const toDateInputValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const getLast7Days = () => {
    const to = new Date();
    to.setHours(0, 0, 0, 0);
    const from = new Date(to);
    from.setDate(from.getDate() - 6);
    return {
        from: toDateInputValue(from),
        to: toDateInputValue(to),
        preset: "7d",
    };
};

export default function AnalyticsPage() {
    const dispatch = useDispatch();
    const [period, setPeriod] = useState(getLast7Days);
    const {
        kpis,
        revenueOrders,
        userGrowth,
        categoryShare,
        topVendors,
        loading,
        error,
        kpiError,
        kpiLoaded,
        chartErrors,
    } = useSelector((s) => s.analytics);
    const displayedKpis = kpis.length
        ? kpis
        : kpiLoaded
            ? kpiError ? UNAVAILABLE_KPIS : ZERO_KPIS
            : [];

    useEffect(() => {
        const dateRange = { from: period.from, to: period.to };
        dispatch(fetchAnalyticsCharts(dateRange));
        dispatch(fetchPaymentAnalytics(dateRange));
    }, [dispatch, period.from, period.to]);

    const retryAnalytics = () => {
        const dateRange = { from: period.from, to: period.to };
        dispatch(fetchAnalyticsCharts(dateRange));
        dispatch(fetchPaymentAnalytics(dateRange));
    };

    return (
        <>
            <PageHeader title="Analytics" subtitle="Understand how revenue, orders and customers are trending.">
                <DashboardDateRangePicker
                    from={period.from}
                    to={period.to}
                    preset={period.preset}
                    onApply={setPeriod}
                    presets={ANALYTICS_PRESETS}
                />
            </PageHeader>

            <ErrorBanner message={error || kpiError} onRetry={retryAnalytics} />

            <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {(kpiLoaded ? displayedKpis : Array.from({ length: 4 })).map((k, i) => (
                        <div key={k?.label || i} className="rounded-xl border border-slate-200 bg-white p-5">
                            {kpiLoaded ? (
                                <>
                                    <p className="text-sm text-slate-400">{k.label}</p>
                                    <p className="mt-2 text-2xl font-bold">{formatKpi(k)}</p>
                                </>
                            ) : (
                                <div className="h-14 animate-pulse rounded bg-slate-100" />
                            )}
                        </div>
                    ))}
                </div>

                <Card title="Revenue and orders">
                    <RevenueOrdersChart
                        data={revenueOrders}
                        loading={loading}
                        error={chartErrors.revenueOrders}
                    />
                </Card>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card title="Customer growth">
                        <UserGrowthChart
                            data={userGrowth}
                            loading={loading}
                            error={chartErrors.userGrowth}
                        />
                    </Card>
                    <Card title="Sales by category">
                        <CategoryPieChart
                            data={categoryShare}
                            loading={loading}
                            error={chartErrors.categoryShare}
                        />
                    </Card>
                </div>

                <Card title="Top vendors by revenue">
                    <TopVendorsChart
                        data={topVendors}
                        loading={loading}
                        error={chartErrors.topVendors}
                    />
                </Card>
            </div>
        </>
    );
}
