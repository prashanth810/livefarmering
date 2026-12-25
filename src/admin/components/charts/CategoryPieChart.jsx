import { Cell, Label, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PIE_COLORS, tooltipStyle } from "./chartTheme";
import ChartEmptyState from "./ChartEmptyState";

export default function CategoryPieChart({ data = [], height = 280, loading = false, error = null }) {
    const totalSales = data.reduce((total, item) => total + Number(item.sales || 0), 0);
    const hasSales = totalSales > 0;
    if (loading && data.length === 0) {
        return <ChartEmptyState height={height} message="Loading category sales..." />;
    }
    if (error) {
        return <ChartEmptyState height={height} message={error} />;
    }
    if (!hasSales) {
        return (
            <div
                role="img"
                aria-label="Sales by category. Total share 0%. No category sales for this date range."
                className="relative flex items-center justify-center rounded-lg bg-slate-50"
                style={{ height }}
            >
                <div className="relative h-44 w-44">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-[18px] border-slate-200"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-xs font-medium text-slate-500">Total</span>
                        <span className="mt-1 text-sm font-semibold text-slate-900">0%</span>
                    </div>
                </div>
                <p className="absolute bottom-3 text-sm text-slate-500">
                    No category sales for this date range.
                </p>
            </div>
        );
    }

    return (
        <div
            role="img"
            aria-label="Sales by category. Total share 100%."
            style={{ height }}
        >
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
                        {data.map((_, i) => (
                            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                        <Label
                            position="center"
                            content={({ viewBox }) => {
                                if (viewBox?.cx == null || viewBox?.cy == null) return null;
                                return (
                                    <g aria-hidden="true" pointerEvents="none">
                                        <text
                                            x={viewBox.cx}
                                            y={viewBox.cy - 7}
                                            textAnchor="middle"
                                            fill="#64748b"
                                            fontSize="12"
                                        >
                                            Total
                                        </text>
                                        <text
                                            x={viewBox.cx}
                                            y={viewBox.cy + 14}
                                            textAnchor="middle"
                                            fill="#0f172a"
                                            fontSize="13"
                                            fontWeight="600"
                                        >
                                            100%
                                        </text>
                                    </g>
                                );
                            }}
                        />
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
