export default function ChartEmptyState({ height, metrics = [], message }) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-center rounded-lg bg-slate-50 text-center"
            style={{ height }}
        >
            <div className="px-4">
                {metrics.length > 0 && (
                    <div className="mb-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
                        {metrics.map(({ label, value }) => (
                            <p key={label} className="text-sm font-semibold text-slate-700">
                                {label}: {value}
                            </p>
                        ))}
                    </div>
                )}
                <p className="text-sm text-slate-500">{message}</p>
            </div>
        </div>
    );
}
