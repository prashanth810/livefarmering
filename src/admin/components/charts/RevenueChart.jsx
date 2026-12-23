import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompact, formatCurrency } from "../../utils/format";
import { axisProps, CHART_COLORS, tooltipStyle } from "./chartTheme";

export default function RevenueChart({ data = [], height = 260, loading = false }) {
    const maximumRevenue = data.reduce((maximum, point) => {
        const revenue = Number(point.revenue);
        return Number.isFinite(revenue) ? Math.max(maximum, revenue) : maximum;
    }, 0);
    const yAxisMaximum = maximumRevenue > 0 ? maximumRevenue * 1.1 : 1;

    return (
        <div style={{ height }}>
            {loading && data.length === 0 ? (
                <div className="h-full animate-pulse rounded-lg bg-slate-100" />
            ) : data.length === 0 ? (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">
                    No revenue data available.
                </div>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={CHART_COLORS.green} stopOpacity={0.25} />
                                <stop offset="100%" stopColor={CHART_COLORS.green} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
                        <XAxis dataKey="day" {...axisProps} />
                        <YAxis
                            {...axisProps}
                            width={48}
                            domain={[0, yAxisMaximum]}
                            tickCount={5}
                            tickFormatter={(value) => `₹${formatCompact(value)}`}
                        />
                        <Tooltip
                            contentStyle={tooltipStyle}
                            labelFormatter={(_label, payload) => payload?.[0]?.payload?.date ?? _label}
                            formatter={(value) => [formatCurrency(value), "Revenue"]}
                        />
                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke={CHART_COLORS.green}
                            strokeWidth={2.5}
                            fill="url(#revenueFill)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
