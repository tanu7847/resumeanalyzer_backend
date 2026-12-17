
import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function Managejobseeker() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await http.get("/users");

            const data = response.data;

            const allUsers = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                    ? data.data
                    : [];

            // Exclude admin accounts
            const jobSeekers = allUsers.filter(
                user => user.role?.toLowerCase() === "user"
            );

            setUsers(jobSeekers);

        } catch (err) {
            console.error("Fetch users error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load job seekers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user =>
        user.username?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid">

            <h2>Manage Job Seekers</h2>

            <p className="text-muted">
                View and manage registered job seekers.
            </p>

            <div className="card p-3 mt-3 shadow-sm">
                <h5>Total Job Seekers</h5>
                <h2 className="text-primary">{users.length}</h2>
            </div>

            {error && (
                <div className="alert alert-danger mt-3">
                    {error}
                </div>
            )}

            <div className="row mt-4 mb-3">
                <div className="col-md-8">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by username..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="col-md-4 mt-2 mt-md-0">
                    <button
                        className="btn btn-primary"
                        onClick={fetchUsers}
                        disabled={loading}
                    >
                        Refresh Users
                    </button>
                </div>
            </div>

            {loading ? (
                <p>Loading job seekers...</p>
            ) : filteredUsers.length === 0 ? (
                <div className="alert alert-info">
                    {users.length === 0
                        ? "No job seekers registered yet."
                        : "No matching users found."}
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Sr. No.</th>
                                <th>Username</th>
                                <th>Role</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map((user, index) => (
                                <tr key={user.username}>
                                    <td>{index + 1}</td>
                                    <td>{user.username}</td>
                                    <td>
                                        <span className="badge bg-success">
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
}

export default Managejobseeker;
