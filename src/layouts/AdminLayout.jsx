
import React from "react";
import {
    Link,
    Outlet,
    useNavigate
} from "react-router-dom";

import "./AdminLayout.css";

function AdminLayout() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/log");
    };

    return (
        <div className="admin-container">

            <aside className="admin-sidebar">

                <h3 className="admin-brand">
                    Job Matcher
                </h3>

                <p className="admin-label">
                    ADMIN PANEL
                </p>

                <ul>

                    <li>
                        <Link to="/admin/dashboard">
                            Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link to="/admin/managejob">
                            Manage Jobs
                        </Link>
                    </li>

                    <li>
                        <Link to="/admin/managejobs">
                            Manage Job Seekers
                        </Link>
                    </li>

                    <li>
                        <Link to="/admin/manageresumes">
                            Manage Resumes
                        </Link>
                    </li>

                </ul>

                <button
                    className="admin-logout"
                    onClick={logout}
                >
                    Logout
                </button>

            </aside>

            <main className="admin-main">
                <Outlet />
            </main>

        </div>
    );
}

export default AdminLayout;
