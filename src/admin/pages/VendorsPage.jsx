import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import PageHeader from "../components/common/PageHeader";
import Card from "../components/common/Card";
import ErrorBanner from "../components/common/ErrorBanner";
import ListToolbar from "../components/common/ListToolbar";
import DataTable from "../components/common/DataTable";
import ShopCell from "../components/common/ShopCell";
import StatusBadge from "../components/common/StatusBadge";
import { fetchVendors } from "../redux/slices/VendorsSlice";

export default function VendorsPage() {
    const dispatch = useDispatch();
    const { list, pagination, loading, error } = useSelector((s) => s.vendors);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [page, setPage] = useState(1);

    useEffect(() => {
        dispatch(fetchVendors({ status, page }));
    }, [dispatch, status, page]);

    const rows = useMemo(() => {
        const q = search.trim().toLowerCase();
        return list.filter((vendor) =>
            !q || [vendor.shop, vendor.owner, vendor.email, vendor.category]
                .some((value) => String(value || "").toLowerCase().includes(q))
        );
    }, [list, search]);

    const columns = [
        { key: "shop", header: "Shop", render: (r) => <ShopCell name={r.shop} sub={r.email} image={r.profile_pic} /> },
        { key: "owner", header: "Owner" },
        { key: "category", header: "Category" },
        { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
    ];

    return (
        <>
            <PageHeader title="Vendors & Shops" subtitle="View vendor details and account status from Authservice." />
            <ErrorBanner message={error} onRetry={() => dispatch(fetchVendors({ status, page }))} />
            <Card>
                <ListToolbar
                    search={search}
                    onSearch={setSearch}
                    placeholder="Search shop, owner, email or category"
                    filter={status}
                    onFilter={(nextStatus) => {
                        setStatus(nextStatus);
                        setPage(1);
                    }}
                    options={["Active", "Suspended", "Inactive"]}
                />
                <DataTable columns={columns} rows={rows} loading={loading} emptyText="No vendors match your search" />
                {!loading && pagination.totalVendors > 0 && (
                    <div className="flex items-center justify-between border-t border-slate-100 px-4 pt-4 text-sm text-slate-500">
                        <span>
                            Page {pagination.currentPage} of {Math.max(pagination.totalPages, 1)}
                            {" · "}{pagination.totalVendors} vendors
                        </span>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                disabled={pagination.currentPage <= 1}
                                onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
                                className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                                aria-label="Previous page"
                            >
                                <FiChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                disabled={pagination.currentPage >= pagination.totalPages}
                                onClick={() => setPage((currentPage) => currentPage + 1)}
                                className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                                aria-label="Next page"
                            >
                                <FiChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </Card>
        </>
    );
}
