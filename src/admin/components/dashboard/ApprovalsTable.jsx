import { useCallback, useEffect, useRef, useState } from "react";
import {
    FiCheck,
    FiCheckCircle,
    FiClock,
    FiEye,
    FiMoreVertical,
    FiX,
} from "react-icons/fi";
import DataTable from "../common/DataTable";
import ShopCell from "../common/ShopCell";
import StatusBadge from "../common/StatusBadge";
import { formatDate } from "../../utils/format";

const DocumentsCell = ({ value }) =>
    value === "Verified" ? (
        <span className="flex items-center gap-1.5 text-emerald-600">
            <FiCheckCircle size={14} /> Verified
        </span>
    ) : (
        <span className="flex items-center gap-1.5 text-slate-400">
            <FiClock size={14} /> {value}
        </span>
    );

function VendorDetailsDialog({ vendor, onClose }) {
    const closeButton = useRef(null);

    useEffect(() => {
        const previousFocus = document.activeElement;
        closeButton.current?.focus();
        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            window.removeEventListener("keydown", closeOnEscape);
            previousFocus?.focus?.();
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="vendor-details-title"
                className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="vendor-details-title" className="text-lg font-semibold text-slate-900">
                            Vendor application
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">{vendor.shop}</p>
                    </div>
                    <button
                        ref={closeButton}
                        type="button"
                        onClick={onClose}
                        aria-label="Close vendor details"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
                    >
                        <FiX size={18} />
                    </button>
                </div>
                <dl className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Email</dt>
                        <dd className="mt-1 break-words text-sm text-slate-800">{vendor.email}</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Category</dt>
                        <dd className="mt-1 text-sm text-slate-800">{vendor.category}</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Registered</dt>
                        <dd className="mt-1 text-sm text-slate-800">{formatDate(vendor.registeredOn)}</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Documents</dt>
                        <dd className="mt-1 text-sm text-slate-800">{vendor.documents}</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Status</dt>
                        <dd className="mt-1"><StatusBadge status={vendor.status} /></dd>
                    </div>
                </dl>
            </section>
        </div>
    );
}

/**
 * Shared by the dashboard and Vendor Approvals page.
 */
export default function ApprovalsTable({ rows, loading, onApprove, onReject, pageSize, updatingIds = [] }) {
    const [viewingVendor, setViewingVendor] = useState(null);
    const closeDetails = useCallback(() => setViewingVendor(null), []);
    const runAction = (event, action, vendor) => {
        event.currentTarget.closest("details")?.removeAttribute("open");
        action?.(vendor);
    };

    const columns = [
        { key: "shop", header: "Vendor Info", render: (r) => <ShopCell name={r.shop} sub={r.email} /> },
        { key: "category", header: "Shop Category" },
        { key: "registeredOn", header: "Registration Date", render: (r) => formatDate(r.registeredOn) },
        { key: "documents", header: "Documents", render: (r) => <DocumentsCell value={r.documents} /> },
        { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
        {
            key: "actions",
            header: "Actions",
            className: "text-center",
            render: (r) => {
                const pending = r.status === "Pending Review";
                const documentsIncomplete = r.documents === "Incomplete";
                const isUpdating = updatingIds.includes(String(r.id));
                const canApprove = pending && !documentsIncomplete && !isUpdating;
                const canReject = pending && !isUpdating;

                return (
                    <details className="relative flex justify-center" aria-busy={isUpdating}>
                        <summary
                            aria-label={`Actions for ${r.shop}`}
                            className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 [&::-webkit-details-marker]:hidden"
                        >
                            <FiMoreVertical size={18} />
                        </summary>
                        <div className="absolute right-0 top-full z-30 mt-1 w-40 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                            <button
                                type="button"
                                onClick={(event) => runAction(event, () => setViewingVendor(r))}
                                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
                            >
                                <FiEye aria-hidden="true" size={15} />
                                View
                            </button>
                            <button
                                type="button"
                                disabled={!canApprove}
                                onClick={(event) => runAction(event, onApprove, r)}
                                title={documentsIncomplete ? "Documents must be verified first" : undefined}
                                className="flex w-full items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-left text-sm font-medium text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-emerald-50"
                            >
                                <FiCheck aria-hidden="true" size={15} />
                                Approve
                            </button>
                            <button
                                type="button"
                                disabled={!canReject}
                                onClick={(event) => runAction(event, onReject, r)}
                                className="mt-1 flex w-full items-center gap-2 rounded-md bg-rose-50 px-3 py-2 text-left text-sm font-medium text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-rose-50"
                            >
                                <FiX aria-hidden="true" size={15} />
                                Reject
                            </button>
                        </div>
                    </details>
                );
            },
        },
    ];

    return (
        <>
            <DataTable columns={columns} rows={rows} loading={loading} pageSize={pageSize} emptyText="No vendor applications" />
            {viewingVendor && <VendorDetailsDialog vendor={viewingVendor} onClose={closeDetails} />}
        </>
    );
}
