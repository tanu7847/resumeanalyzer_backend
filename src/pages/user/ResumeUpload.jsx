
import React, { useState } from "react";
import { http } from "../../api/api";

function ResumeUpload() {
    const storedUser = localStorage.getItem("user");

    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch {
        user = null;
    }

    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);

    const getErrorMessage = (err) => {
        const detail = err.response?.data?.detail;

        if (Array.isArray(detail)) {
            return detail
                .map((item) => {
                    const field = Array.isArray(item.loc)
                        ? item.loc.join(" → ")
                        : "Field";

                    return `${field}: ${item.msg}`;
                })
                .join("; ");
        }

        if (typeof detail === "string") {
            return detail;
        }

        return err.message || "Resume upload failed. Please try again.";
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setResume(null);

        if (!user?.username) {
            setError("Please login before uploading a resume.");
            return;
        }

        if (!file) {
            setError("Please select a PDF file.");
            return;
        }

        if (
            file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            setError("Only PDF files are allowed.");
            return;
        }

        const formData = new FormData();
        formData.append("username", user.username);
        formData.append("file", file);

        try {
            setLoading(true);

            const response = await http.post(
                "/upload-resume/",
                formData
            );

            setMessage(
                response.data.message || "Resume uploaded successfully."
            );

            setResume(response.data.resume);
            setFile(null);

            e.target.reset();

        } catch (err) {
            console.error(
                "Resume upload error:",
                err.response?.data || err
            );

            setError(getErrorMessage(err));

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-4">
            <h2>Upload Resume</h2>

            <div className="card p-4 mt-3">
                <form onSubmit={handleUpload}>
                    <label className="form-label">
                        Select Resume PDF
                    </label>

                    <input
                        type="file"
                        accept=".pdf,application/pdf"
                        className="form-control mb-3"
                        onChange={(e) => {
                            setFile(e.target.files?.[0] || null);
                        }}
                    />

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Uploading..." : "Upload Resume"}
                    </button>
                </form>

                {message && (
                    <div className="alert alert-success mt-3">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger mt-3">
                        {error}
                    </div>
                )}

                {resume && (
                    <div className="mt-4">
                        <h4>Resume Analysis Result</h4>

                        <p>
                            <strong>Resume ID:</strong>{" "}
                            {resume.id}
                        </p>

                        <p>
                            <strong>File Name:</strong>{" "}
                            {resume.name}
                        </p>

                        <p>
                            <strong>Extracted Skills:</strong>
                        </p>

                        <div className="alert alert-info">
                            {resume.skills || "No skills detected"}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ResumeUpload;
