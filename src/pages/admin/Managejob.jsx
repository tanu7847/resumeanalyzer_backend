
import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function ManageJob() {
    const [jobs, setJobs] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        skills: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Supports both a direct list and {data: [...]}
    const getList = (responseData) => {
        if (Array.isArray(responseData)) {
            return responseData;
        }

        if (Array.isArray(responseData?.data)) {
            return responseData.data;
        }

        if (Array.isArray(responseData?.jobs)) {
            return responseData.jobs;
        }

        return [];
    };

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await http.get("/jobs");

            console.log("Jobs API response:", response.data);

            setJobs(getList(response.data));

        } catch (err) {
            console.error("Fetch jobs error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load jobs."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const addJob = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const response = await http.post("/jobs", form);

            setMessage(
                response.data?.message ||
                "Job added successfully."
            );

            setForm({
                title: "",
                description: "",
                skills: ""
            });

            await fetchJobs();

        } catch (err) {
            console.error("Add job error:", err);

            setError(
                err.response?.data?.detail ||
                "Unable to add job."
            );
        }
    };

    const deleteJob = async (id) => {
        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        setMessage("");
        setError("");

        try {
            await http.delete(`/jobs/${id}`);

            setMessage("Job deleted successfully.");

            await fetchJobs();

        } catch (err) {
            console.error("Delete job error:", err);

            setError(
                err.response?.data?.detail ||
                "Unable to delete job."
            );
        }
    };

    return (
        <div className="container-fluid">

            <h2>Manage Jobs</h2>
            <div className="card p-3 mt-3 shadow-sm">
            <h5>Total Jobs</h5>
            <h2 className="text-success">{jobs.length}</h2>
            </div>

            {message && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="card p-4 mt-3 shadow-sm">

                <h4>Add New Job</h4>

                <form onSubmit={addJob}>

                    <label className="form-label">Job Title</label>

                    <input
                        type="text"
                        name="title"
                        className="form-control mb-3"
                        placeholder="Enter job title"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />

                    <label className="form-label">Job Description</label>

                    <textarea
                        name="description"
                        className="form-control mb-3"
                        rows="3"
                        placeholder="Enter job description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <label className="form-label">Required Skills</label>

                    <input
                        type="text"
                        name="skills"
                        className="form-control mb-3"
                        placeholder="Python, React, MySQL"
                        value={form.skills}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={!form.title.trim() || !form.skills.trim()}
                    >
                        Add Job
                    </button>

                </form>

            </div>

            <div className="mt-4">

                <h4>Existing Jobs</h4>

                {loading ? (
                    <p>Loading jobs...</p>
                ) : jobs.length === 0 ? (
                    <div className="alert alert-info">
                        No jobs found. Add your first job using the form above.
                    </div>
                ) : (

                    <div className="table-responsive">

                        <table className="table table-bordered table-striped">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Skills</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {jobs.map((job) => (
                                    <tr key={job.id}>
                                        <td>{job.id}</td>
                                        <td>{job.title}</td>
                                        <td>{job.description || "N/A"}</td>
                                        <td>
                                            {Array.isArray(job.skills)
                                                ? job.skills.join(", ")
                                                : job.skills || "N/A"}
                                        </td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => deleteJob(job.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default ManageJob;
