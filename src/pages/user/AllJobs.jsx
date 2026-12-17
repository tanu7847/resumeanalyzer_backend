import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function AllJobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchJobs = async () => {

        try {

            const response = await http.get("/jobs");

            setJobs(response.data.data || []);

        } catch (err) {

            setError("Unable to load jobs.");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchJobs();

    }, []);

    return (

        <div className="container py-4">

            <h2>Available Jobs</h2>

            {loading && <p>Loading jobs...</p>}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="row mt-3">

                {jobs.map((job) => (

                    <div
                        className="col-md-6 mb-3"
                        key={job.id}
                    >

                        <div className="card p-4 h-100">

                            <h4>{job.title}</h4>

                            <p>{job.description}</p>

                            <p>
                                <strong>Required Skills:</strong>
                            </p>

                            <p>{job.skills}</p>

                        </div>

                    </div>

                ))}

            </div>

            {!loading && jobs.length === 0 && (
                <p>No jobs available currently.</p>
            )}

        </div>

    );

}

export default AllJobs;