import { FiMinus, FiMoreHorizontal, FiTrendingDown, FiTrendingUp } from "react-icons/fi";
import Card from "../common/Card";
import RevenueChart from "../charts/RevenueChart";
import { formatCurrency } from "../../utils/format";

export default function RevenueOverview({ data, loading }) {
    const change = data?.change;
    const TrendIcon = change?.direction === "up"
        ? FiTrendingUp
        : change?.direction === "down" ? FiTrendingDown : FiMinus;
    const changeTone = change?.direction === "up"
        ? "text-emerald-600"
        : change?.direction === "down" ? "text-red-500" : "text-slate-400";
    const percentChange = change?.percentChange;

    return (
        <Card
            title="Revenue Overview"
            className="h-full"
            action={
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-base font-semibold text-slate-900">
                            {data ? formatCurrency(data.totalRevenue) : loading ? "Loading..." : "—"}
                        </p>
                        {change && (
                            <p className={`mt-0.5 flex items-center justify-end gap-1 text-xs font-medium ${changeTone}`}>
                                <TrendIcon size={13} />
                                {percentChange !== null && percentChange !== undefined && (
                                    <>{percentChange > 0 ? "+" : ""}{percentChange}%</>
                                )}
                                <span className="font-normal text-slate-400">{change.label}</span>
                            </p>
                        )}
                    </div>
                    
                </div>
            }>
            <RevenueChart data={data?.days ?? []} loading={loading} height={240} />
        </Card>
    );
}
