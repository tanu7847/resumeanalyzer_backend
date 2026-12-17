import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function UserLayout() {

    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/log");

    };

    return (

        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

                <div className="container-fluid">

                    <Link
                        className="navbar-brand"
                        to="/user/uhome"
                    >
                        Job Matcher
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#userNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="userNavbar"
                    >

                        <ul className="navbar-nav me-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/uhome">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/resumeup">
                                    Upload Resume
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/alljob">
                                    All Jobs
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/user/mjob">
                                    Matching Jobs
                                </Link>
                            </li>

                        </ul>

                        <span className="navbar-text text-white me-3">
                            {user?.username}
                        </span>

                        <button
                            className="btn btn-outline-light"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </nav>

            <Outlet />

        </div>

    );

}

export default UserLayout;