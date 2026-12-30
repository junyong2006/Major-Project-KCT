import { Link } from "react-router-dom";

const statistics = [
    {
        label: "Total products",
        value: "—",
    },
    {
        label: "Published products",
        value: "—",
    },
    {
        label: "Draft products",
        value: "—",
    },
    {
        label: "Hidden products",
        value: "—",
    },
];

const recentActivities = [
    {
        id: 1,
        activity: "Product description updated",
        updatedBy: "Editor",
    },
    {
        id: 2,
        activity: "New product saved as draft",
        updatedBy: "Editor",
    },
    {
        id: 3,
        activity: "Product image replaced",
        updatedBy: "Admin",
    },
    {
        id: 4,
        activity: "Product published",
        updatedBy: "Admin",
    },
];

const publishingStatuses = [
    {
        label: "Published",
        className: "published",
    },
    {
        label: "Drafts",
        className: "draft",
    },
    {
        label: "Hidden",
        className: "hidden",
    },
];
const quickActions = [
    {
        title: "+ Add Product",
        description: "Create a new listing",
        path: "/admin/products/new",
    },
    {
        title: "Manage Categories",
        description: "Organise catalogue groups",
        path: "/admin/categories",
    },
    {
        title: "Open Media Library",
        description: "Upload and manage images",
        path: "/admin/media",
    },
];

function AdminDashboard() {
    return (
        <div className="admin-dashboard">

            <section className="admin-dashboard-heading">

                <h1>Admin Dashboard</h1>

                <p>
                    Quick overview of catalogue publishing and staff
                    activity (sample dashboard).
                </p>

            </section>

            <section className="admin-statistics-grid">

                {statistics.map((statistic) => (
                    <article
                        className="admin-statistic-card"
                        key={statistic.label}
                    >
                        <p>{statistic.label}</p>
                        <h2>{statistic.value}</h2>
                    </article>
                ))}

            </section>

            <section className="admin-dashboard-overview">

                <article className="admin-dashboard-panel">

                    <h2>Recent Product Activity</h2>

                    <table className="admin-activity-table">

                        <thead>
                            <tr>
                                <th>Activity</th>
                                <th>Updated by</th>
                            </tr>
                        </thead>

                        <tbody>

                            {recentActivities.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.activity}</td>
                                    <td>{item.updatedBy}</td>
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </article>

                <article className="admin-dashboard-panel">

                    <h2>Publishing Snapshot</h2>

                    <p className="admin-panel-description">
                        Counts appear once connected to backend data.
                    </p>

                    <div className="admin-publishing-list">

                        {publishingStatuses.map((status) => (
                            <div
                                className="admin-publishing-item"
                                key={status.label}
                            >
                                <h3>{status.label}</h3>

                                <div
                                    className={`admin-publishing-bar ${status.className}`}
                                    aria-hidden="true"
                                />
                            </div>
                        ))}

                    </div>

                </article>

            </section>

            <section className="admin-quick-actions">

                <h2>Quick Actions</h2>

                <div className="admin-quick-actions-grid">

                    {quickActions.map((action) => (
                        <Link
                            key={action.path}
                            to={action.path}
                            className="admin-quick-action-card"
                        >
                            <h3>{action.title}</h3>
                            <p>{action.description}</p>
                        </Link>
                    ))}

                </div>

            </section>

            <p className="admin-dashboard-disclaimer">
                Dashboard values and events are placeholders,
                not live KCT data.
            </p>

        </div>
    );
}

export default AdminDashboard;