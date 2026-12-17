import React from "react";
import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="container py-5">

            <div className="text-center p-5">

                <h1>AI Resume Analyzer & Job Matcher</h1>

                <p className="lead mt-3">
                    Upload your resume, analyze your skills
                    and discover jobs matching your profile.
                </p>

                <div className="mt-4">

                    <Link
                        to="/reg"
                        className="btn btn-primary me-3"
                    >
                        Get Started
                    </Link>

                    <Link
                        to="/log"
                        className="btn btn-outline-primary"
                    >
                        Login
                    </Link>

                </div>

            </div>

            <div className="row mt-5">

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>Resume Analysis</h4>
                        <p>
                            Extract skills and information
                            from your uploaded PDF resume.
                        </p>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>Skill Extraction</h4>
                        <p>
                            Identify technical skills from
                            your resume automatically.
                        </p>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card p-4 h-100">
                        <h4>Job Matching</h4>
                        <p>
                            Find suitable jobs using
                            skill matching and semantic similarity.
                        </p>
                    </div>
                </div>

            </div>

        </div>

    );

}

export default Home;