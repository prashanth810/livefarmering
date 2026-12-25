import { Link } from "react-router-dom";
import Card from "../common/Card";
import ApprovalsTable from "./ApprovalsTable";

export default function PendingApprovals({ rows, loading, updatingIds, onApprove, onReject }) {
    return (
        <Card
            title="Pending Vendor Approvals"
            action={
                <Link to="/admin/vendor-approvals" className="text-sm font-medium text-teal-600 hover:underline">
                    View All
                </Link>
            }
        >
            <ApprovalsTable
                rows={rows.slice(0, 3)}
                loading={loading}
                updatingIds={updatingIds}
                onApprove={onApprove}
                onReject={onReject}
            />
        </Card>
    );
}
