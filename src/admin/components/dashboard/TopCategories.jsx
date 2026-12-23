import Card from "../common/Card";

const BAR_COLORS = ["bg-emerald-600", "bg-orange-500", "bg-blue-500", "bg-yellow-500"];

export default function TopCategories({ categories = [], loading = false, error, onRetry }) {
    const topCategories = categories.slice(0, 5);

    return (
        <Card title="Top Selling Categories" className="h-full">
            {loading ? (
                <div className="space-y-5" aria-label="Loading top-selling categories">
                    {Array.from({ length: 4 }, (_, index) => (
                        <div key={index} className="space-y-2" aria-hidden="true">
                            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                            <div className="h-1.5 animate-pulse rounded-full bg-slate-100" />
                        </div>
                    ))}
                </div>
            ) : error ? (
                <div role="alert" className="flex items-center justify-between gap-3 text-sm text-red-700">
                    <span>{error}</span>
                    {onRetry && (
                        <button
                            type="button"
                            onClick={onRetry}
                            className="min-h-11 shrink-0 rounded-lg px-3 font-semibold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                        >
                            Try again
                        </button>
                    )}
                </div>
            ) : topCategories.length ? (
                <div className="space-y-5">
                    {topCategories.map((category, index) => {
                        const percentage = Math.max(0, Math.min(100, Number(category.percentage) || 0));
                        return (
                            <div key={category.category}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                                    <span className="font-medium text-slate-800">{category.category}</span>
                                    <span className="shrink-0 text-slate-500">{percentage}%</span>
                                </div>
                                <div
                                    className="h-1.5 rounded-full bg-slate-100"
                                    role="progressbar"
                                    aria-label={`${category.category} share of sales`}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={percentage}
                                >
                                    <div
                                        className={`h-1.5 rounded-full ${BAR_COLORS[index % BAR_COLORS.length]}`}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <p className="mt-1 text-xs text-slate-500">
                                    {Number(category.unitsSold) || 0} units sold
                                </p>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <p className="py-2 text-sm text-slate-500">No category sales yet.</p>
            )}
        </Card>
    );
}
