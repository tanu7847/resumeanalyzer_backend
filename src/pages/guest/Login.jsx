
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../../api/api";

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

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
            return detail
                .map(item => `${item.loc?.join(".")}: ${item.msg}`)
                .join(", ");
        }

        if (typeof detail === "string") {
            return detail;
        }

        return err.response?.data?.message ||
            err.message ||
            "Login failed. Please try again.";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await http.post("/login", {
                username: form.username.trim(),
                password: form.password
            });

            if (!response.data.user) {
                throw new Error("Invalid login response from server.");
            }

            const user = response.data.user;

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            if (user.role === "admin") {
                navigate("/admin/dashboard");
            } else {
                navigate("/user/uhome");
            }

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
                    Login
                </h2>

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
                        placeholder="Enter username"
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
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center mt-3">
                    New user?{" "}
                    <Link to="/reg">Register</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
