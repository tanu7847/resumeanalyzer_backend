
import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function Dashboard() {

    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await http.get("/admin/stats");

            console.log("Axios dashboard response:", response.data);

            setStats(response.data);

        } catch (err) {
            console.error("Dashboard error:", err);
            setError(err.message || "Unable to load statistics.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    return (
        <div className="container-fluid">

            <h2>Admin Dashboard</h2>

            <p className="text-muted">
                Resume Analyzer & Job Matcher Administration
            </p>

            {loading && <p>Loading statistics...</p>}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {stats && !loading && (

                <div className="row mt-4">

                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm p-4">
                            <h5>Total Job Seekers</h5>
                            <h2 style={{ color: "#0d6efd" }}>
                                {stats.total_users}
                            </h2>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm p-4">
                            <h5>Total Jobs</h5>
                            <h2 style={{ color: "#198754" }}>
                                {stats.total_jobs}
                            </h2>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm p-4">
                            <h5>Total Resumes</h5>
                            <h2 style={{ color: "#0dcaf0" }}>
                                {stats.total_resumes}
                            </h2>
                        </div>
                    </div>

                </div>
            )}

            <button
                className="btn btn-outline-primary mt-3"
                onClick={fetchDashboard}
                disabled={loading}
            >
                Refresh Statistics
            </button>

        </div>
    );
}

export default Dashboard;
