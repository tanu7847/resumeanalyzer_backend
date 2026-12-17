
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../../api/api";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: "",
        role: "user"
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const getErrorMessage = (err) => {
        const detail = err.response?.data?.detail;

        if (Array.isArray(detail)) {
            return detail.map((item) => item.msg).join(", ");
        }

        if (typeof detail === "string") {
            return detail;
        }

        return "Registration failed. Please try again.";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            setLoading(true);

            const response = await http.post("/register", {
                username: form.username.trim(),
                password: form.password,
                role: "user"
            });

            setMessage(
                response.data.message || "Registration successful!"
            );

            setTimeout(() => {
                navigate("/log");
            }, 1200);

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div
                className="card p-4 mx-auto shadow"
                style={{ maxWidth: "450px" }}
            >
                <h2 className="text-center mb-4">
                    User Registration
                </h2>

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

                <form onSubmit={handleSubmit}>
                    <label className="form-label">
                        Username
                    </label>

                    <input
                        type="text"
                        name="username"
                        className="form-control mb-3"
                        value={form.username}
                        onChange={handleChange}
                        required
                    />

                    <label className="form-label">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        className="form-control mb-3"
                        value={form.password}
                        onChange={handleChange}
                        minLength={6}
                        required
                    />

                    <label className="form-label">
                        Account Role
                    </label>

                    <select
                        className="form-select mb-3"
                        name="role"
                        value="user"
                        disabled
                    >
                        <option value="user">User</option>
                    </select>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="text-center mt-3">
                    Already registered?{" "}
                    <Link to="/log">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
