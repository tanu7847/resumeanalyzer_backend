
import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function AdminResumes() {
    const [resumes, setResumes] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedResume, setSelectedResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchResumes = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await http.get("/admin/resumes");

            const data = response.data;

            const resumeList = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                    ? data.data
                    : [];

            setResumes(resumeList);

        } catch (err) {
            console.error("Fetch resumes error:", err);

            setError(
                err.response?.data?.detail ||
                "Unable to load uploaded resumes."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResumes();
    }, []);

    const filteredResumes = resumes.filter(resume => {
        const query = search.toLowerCase();

        return (
            resume.name?.toLowerCase().includes(query) ||
            resume.username?.toLowerCase().includes(query)
        );
    });

    return (
        <div className="container-fluid">

            <h2>Manage Resumes</h2>

            <p className="text-muted">
                View resumes uploaded by all job seekers.
            </p>

            <div className="card p-3 mt-3 shadow-sm">
                <h5>Total Uploaded Resumes</h5>
                <h2 className="text-info">{resumes.length}</h2>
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
                        placeholder="Search by filename or username..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="col-md-4 mt-2 mt-md-0">
                    <button
                        className="btn btn-primary"
                        onClick={fetchResumes}
                        disabled={loading}
                    >
                        Refresh Resumes
                    </button>
                </div>
            </div>

            {loading ? (
                <p>Loading resumes...</p>
            ) : filteredResumes.length === 0 ? (
                <div className="alert alert-info">
                    No uploaded resumes found.
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Resume ID</th>
                                <th>Filename</th>
                                <th>Username</th>
                                <th>Extracted Skills</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredResumes.map(resume => (
                                <tr key={resume.id}>
                                    <td>{resume.id}</td>
                                    <td>{resume.name}</td>
                                    <td>{resume.username}</td>
                                    <td>
                                        {resume.skills || "No skills detected"}
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-info btn-sm"
                                            onClick={() =>
                                                setSelectedResume(resume)
                                            }
                                        >
                                            View Resume
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedResume && (
                <div className="card shadow-sm p-4 mt-4">

                    <div className="d-flex justify-content-between align-items-center">
                        <h4>Resume Details</h4>

                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setSelectedResume(null)}
                        >
                            Close
                        </button>
                    </div>

                    <hr />

                    <p>
                        <strong>Filename:</strong>{" "}
                        {selectedResume.name}
                    </p>

                    <p>
                        <strong>Username:</strong>{" "}
                        {selectedResume.username}
                    </p>

                    <p>
                        <strong>Skills:</strong>{" "}
                        {selectedResume.skills || "No skills detected"}
                    </p>

                    <h5>Extracted Resume Content</h5>

                    <div
                        className="border rounded p-3"
                        style={{
                            maxHeight: "400px",
                            overflowY: "auto",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere"
                        }}
                    >
                        {selectedResume.content ||
                            "No extracted content available."}
                    </div>

                </div>
            )}

        </div>
    );
}

export default AdminResumes;
