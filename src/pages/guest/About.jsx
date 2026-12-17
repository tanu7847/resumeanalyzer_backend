import React from "react";

function About() {

    return (

        <div className="container py-5">

            <h2 className="text-center mb-4">
                About Resume Analyzer & Job Matcher
            </h2>

            <div className="card p-4">

                <p>
                    Resume Analyzer & Job Matcher is an
                    application designed to help job seekers
                    analyze their resumes and identify
                    suitable job opportunities.
                </p>

                <h4>Our Features</h4>

                <ul>
                    <li>Resume PDF upload</li>
                    <li>Automatic text extraction</li>
                    <li>Technical skill extraction</li>
                    <li>Job listing management</li>
                    <li>Resume and job matching</li>
                    <li>Job matching percentage</li>
                    <li>Admin dashboard</li>
                </ul>

            </div>

        </div>

    );

}

export default About;