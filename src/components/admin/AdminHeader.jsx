import { Link } from "react-router-dom";

function AdminHeader() {
    return (
        <header className="admin-header">

            {/* Display the portal name */}
            <div className="admin-header-title">
                KCT / Internal Management
            </div>

            {/* Top navigation links */}
            <nav className="admin-header-navigation">

                <Link to="/admin/dashboard">
                    Dashboard
                </Link>

                <span>|</span>

                <Link to="/admin/help">
                    Help
                </Link>

                <span>|</span>

                <Link to="/admin/account">
                    Staff account
                </Link>

            </nav>

        </header>
    );
}

export default AdminHeader;