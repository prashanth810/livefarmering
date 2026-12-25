import { useState } from "react";
import { FiCalendar, FiChevronDown } from "react-icons/fi";

const PRESETS = [
    { value: "7d", label: "Last 7 Days", days: 7 },
    { value: "30d", label: "Last 30 Days", days: 30 },
    { value: "90d", label: "Last 90 Days", days: 90 },
];

const toDateInputValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const getPresetRange = (days) => {
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const start = new Date(end);
    start.setDate(start.getDate() - days + 1);
    return { from: toDateInputValue(start), to: toDateInputValue(end) };
};

const formatDate = (value) => {
    const [year, month, day] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(year, month - 1, day));
};

export default function DashboardDateRangePicker({
    from,
    to,
    preset,
    onApply,
    presets = PRESETS,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [draftFrom, setDraftFrom] = useState(from);
    const [draftTo, setDraftTo] = useState(to);
    const [draftPreset, setDraftPreset] = useState(preset);

    const appliedPreset = presets.find((item) => item.value === preset);
    const buttonLabel = appliedPreset
        ? appliedPreset.label
        : `${formatDate(from)} – ${formatDate(to)}`;
    const invalidRange = !draftFrom || !draftTo || draftFrom > draftTo;

    const togglePicker = () => {
        if (!isOpen) {
            setDraftFrom(from);
            setDraftTo(to);
            setDraftPreset(preset);
        }
        setIsOpen((open) => !open);
    };

    const selectPreset = ({ value, days }) => {
        const range = getPresetRange(days);
        setDraftFrom(range.from);
        setDraftTo(range.to);
        setDraftPreset(value);
    };

    const applyRange = () => {
        if (invalidRange) return;
        onApply({ from: draftFrom, to: draftTo, preset: draftPreset || null });
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                type="button"
                onClick={togglePicker}
                aria-expanded={isOpen}
                aria-controls="dashboard-date-range-picker"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-emerald-500 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 outline-none transition hover:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
                <FiCalendar size={16} className="shrink-0 text-slate-500" />
                <span>{buttonLabel}</span>
                <FiChevronDown
                    size={15}
                    className={`shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div
                    id="dashboard-date-range-picker"
                    role="dialog"
                    aria-label="Select dashboard date range"
                    onKeyDown={(event) => {
                        if (event.key === "Escape") setIsOpen(false);
                    }}
                    className="absolute right-0 z-30 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
                >
                    <p className="text-sm font-semibold text-slate-900">Select date range</p>

                    <div className="mt-3 flex gap-2">
                        {presets.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => selectPreset(item)}
                                aria-pressed={draftPreset === item.value}
                                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
                                    draftPreset === item.value
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                                }`}
                            >
                                {item.label.replace("Last ", "")}
                            </button>
                        ))}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor="dashboard-date-from" className="mb-1.5 block text-xs font-medium text-slate-600">
                                From
                            </label>
                            <input
                                id="dashboard-date-from"
                                type="date"
                                required
                                max={draftTo || undefined}
                                value={draftFrom}
                                onChange={(event) => {
                                    setDraftFrom(event.target.value);
                                    setDraftPreset("");
                                }}
                                className="w-full min-w-0 rounded-md border border-slate-300 px-2 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                            />
                        </div>
                        <div>
                            <label htmlFor="dashboard-date-to" className="mb-1.5 block text-xs font-medium text-slate-600">
                                To
                            </label>
                            <input
                                id="dashboard-date-to"
                                type="date"
                                required
                                min={draftFrom || undefined}
                                value={draftTo}
                                onChange={(event) => {
                                    setDraftTo(event.target.value);
                                    setDraftPreset("");
                                }}
                                className="w-full min-w-0 rounded-md border border-slate-300 px-2 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                            />
                        </div>
                    </div>

                    {invalidRange && (
                        <p role="alert" className="mt-2 text-xs text-red-600">
                            Choose both dates and make sure the end date is not before the start date.
                        </p>
                    )}

                    <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="min-h-10 rounded-md px-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            disabled={invalidRange}
                            onClick={applyRange}
                            className="min-h-10 rounded-md bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
