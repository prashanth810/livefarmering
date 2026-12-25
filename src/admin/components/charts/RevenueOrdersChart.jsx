import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompact, formatCurrency } from "../../utils/format";
import { axisProps, CHART_COLORS, tooltipStyle } from "./chartTheme";
import ChartEmptyState from "./ChartEmptyState";

export default function RevenueOrdersChart({ data = [], height = 300, loading = false, error = null }) {
    if (loading && data.length === 0) {
        return <ChartEmptyState height={height} message="Loading revenue and order data..." />;
    }
    if (error) {
        return <ChartEmptyState height={height} message={error} />;
    }
    if (data.length === 0) {
        return (
            <ChartEmptyState
                height={height}
                metrics={[
                    { label: "Revenue", value: formatCurrency(0) },
                    { label: "Orders", value: "0" },
                ]}
                message="No revenue or orders for this date range."
            />
        );
    }

    return (
        <div style={{ height }}>
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="label" {...axisProps} />
                    <YAxis yAxisId="left" {...axisProps} width={48} tickFormatter={(v) => `₹${formatCompact(v)}`} />
                    <YAxis yAxisId="right" orientation="right" {...axisProps} width={40} tickFormatter={formatCompact} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                    <Bar yAxisId="left" dataKey="revenue" name="Revenue (₹)" fill={CHART_COLORS.green} radius={[6, 6, 0, 0]} barSize={28} />
                    <Line yAxisId="right" type="monotone" dataKey="orders" name="Orders" stroke={CHART_COLORS.orange} strokeWidth={2.5} dot={{ r: 3 }} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
}
