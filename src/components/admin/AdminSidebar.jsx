import { Link, NavLink } from "react-router-dom";

const navigationItems = [
    {
        name: "Dashboard",
        path: "/admin/dashboard",
    },
    {
        name: "Products",
        path: "/admin/products",
    },
    {
        name: "Categories",
        path: "/admin/categories",
    },
    {
        name: "Media library",
        path: "/admin/media",
    },
    {
        name: "Staff accounts",
        path: "/admin/staff",
    },
    {
        name: "Activity history",
        path: "/admin/activity",
    },
];

function AdminSidebar() {
    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-brand">
                <h2>KCT</h2>
                <span>STAFF PORTAL</span>
            </div>

            <nav className="admin-sidebar-navigation">

                <p className="admin-sidebar-label">
                    WORKSPACE
                </p>
                {navigationItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `admin-sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}

            </nav>

            <div className="admin-sidebar-bottom">

                <Link
                    to="/"
                    className="admin-public-website-link"
                >
                    View public website
                </Link>

                <p>Authorised staff access</p>

            </div>

        </aside>
    );
}

export default AdminSidebar;