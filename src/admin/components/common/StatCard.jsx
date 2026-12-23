import { FiMinus, FiTrendingDown, FiTrendingUp } from "react-icons/fi";

const TONES = {
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-500",
    blue: "bg-blue-50 text-blue-500",
    yellow: "bg-amber-50 text-amber-500",
};

export default function StatCard({ label, value, change, icon: Icon, tone = "green" }) {
    const percentChange = typeof change === "object" ? change.percentChange : change;
    const direction = typeof change === "object"
        ? change.direction
        : percentChange > 0 ? "up" : percentChange < 0 ? "down" : "flat";
    const positive = direction === "up";
    const changeLabel = typeof change === "object" ? change.label : "vs last month";
    const TrendIcon = direction === "up" ? FiTrendingUp : direction === "down" ? FiTrendingDown : FiMinus;
    const changeTone = direction === "up"
        ? "text-emerald-600"
        : direction === "down" ? "text-red-500" : "text-slate-400";

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between">
                <p className="text-sm text-slate-400">{label}</p>
                {Icon && (
                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${TONES[tone]}`}>
                        <Icon size={18} />
                    </span>
                )}
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
            {change !== undefined && change !== null && (
                <p className={`mt-2 flex items-center gap-1 text-xs font-medium ${changeTone}`}>
                    <TrendIcon size={13} />
                    {percentChange !== null && percentChange !== undefined && (
                        <>{positive ? "+" : ""}{percentChange}%</>
                    )}
                    <span className="font-normal text-slate-400">{changeLabel}</span>
                </p>
            )}
        </div>
    );
}
