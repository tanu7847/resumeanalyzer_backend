import React, { useEffect, useState } from "react";
import { http } from "../../api/api";

function MatchingJobs() {

    const storedUser = localStorage.getItem("user");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;

    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState("");
    const [matchedJobs, setMatchedJobs] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchResumes = async () => {

            if (!user?.username) {
                setError("Please login first.");
                return;
            }

            try {

                const response = await http.get(
                    `/resumes/${encodeURIComponent(user.username)}`
                );

                const data = response.data.data || [];

                setResumes(data);

                if (data.length > 0) {
                    setSelectedResume(String(data[0].id));
                }

            } catch (err) {

                setError("Unable to load your resumes.");

            }

        };

        fetchResumes();

    }, []);

    const findMatchingJobs = async () => {

        if (!selectedResume) {

            setError("Please upload and select a resume first.");
            return;

        }

        try {

            setLoading(true);
            setError("");
            setMatchedJobs([]);

            const response = await http.get(
                `/match/${selectedResume}`
            );

            setMatchedJobs(
                response.data.matched_jobs || []
            );

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Unable to find matching jobs."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container py-4">

            <h2>Matching Jobs</h2>

            <div className="card p-4 mt-3">

                <label>Select Your Resume</label>

                <select
                    className="form-select mb-3"
                    value={selectedResume}
                    onChange={(e) => {
                        setSelectedResume(e.target.value);
                        setMatchedJobs([]);
                    }}
                >

                    <option value="">
                        Select Resume
                    </option>

                    {resumes.map((resume) => (

                        <option
                            key={resume.id}
                            value={resume.id}
                        >
                            {resume.name}
                        </option>

                    ))}

                </select>

                <button
                    className="btn btn-primary"
                    onClick={findMatchingJobs}
                    disabled={loading || !selectedResume}
                >
                    {loading ? "Analyzing..." : "Find Matching Jobs"}
                </button>

            </div>

            {error && (
                <div className="alert alert-danger mt-3">
                    {error}
                </div>
            )}

            <div className="mt-4">

                <h3>Matching Results</h3>

                {matchedJobs.map((job) => (

                    <div
                        className="card p-4 mb-3"
                        key={job.id}
                    >

                        <div className="d-flex justify-content-between flex-wrap">

                            <h4>{job.title}</h4>

                            <h5 className="text-success">
                                {job.score}% Match
                            </h5>

                        </div>

                        <p>{job.description}</p>

                        <p>
                            <strong>Required Skills:</strong>
                            {" "}{job.skills}
                        </p>

                        <p>
                            <strong>Matched Skills:</strong>
                            {" "}{job.matched_skills.join(", ") || "None"}
                        </p>

                        <div className="mb-2">
                            <strong>Skill Match:</strong>
                            {" "}{job.skill_score}%
                        </div>

                        <div className="progress mb-3">

                            <div
                                className="progress-bar bg-success"
                                role="progressbar"
                                style={{
                                    width: `${job.score}%`
                                }}
                                aria-valuenow={job.score}
                                aria-valuemin="0"
                                aria-valuemax="100"
                            >
                                {job.score}%
                            </div>

                        </div>

                        <p>
                            <strong>Semantic Similarity:</strong>
                            {" "}{job.semantic_score}%
                        </p>

                    </div>

                ))}

                {matchedJobs.length === 0 && !loading && !error && (

                    <p>
                        Select a resume and click Find Matching Jobs.
                    </p>

                )}

            </div>

        </div>

    );

}

export default MatchingJobs;