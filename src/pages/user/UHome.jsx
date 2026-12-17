import React from "react";
import { Link } from "react-router-dom";

function UHome() {

    const storedUser = localStorage.getItem("user");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;

    return (

        <div className="container py-4">

            <h2>
                Welcome, {user?.username || "Job Seeker"}
            </h2>

            <p className="text-muted">
                Your Resume Analyzer dashboard
            </p>

            <div className="row mt-4">

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>Upload Resume</h4>
                        <p>
                            Upload your PDF resume
                            and extract your skills.
                        </p>

                        <Link
                            to="/user/resumeup"
                            className="btn btn-primary"
                        >
                            Upload Resume
                        </Link>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>All Jobs</h4>
                        <p>
                            Explore all available
                            job opportunities.
                        </p>

                        <Link
                            to="/user/alljob"
                            className="btn btn-primary"
                        >
                            View Jobs
                        </Link>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>Matching Jobs</h4>
                        <p>
                            Discover jobs that match
                            your resume skills.
                        </p>

                        <Link
                            to="/user/mjob"
                            className="btn btn-primary"
                        >
                            Find Matches
                        </Link>
                    </div>
                </div>

            </div>

        </div>

    );

}

export default UHome;