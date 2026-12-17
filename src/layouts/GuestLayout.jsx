import React from "react";
import { Link, Outlet } from "react-router-dom";

function GuestLayout() {

    return (

        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

                <div className="container-fluid">

                    <Link className="navbar-brand" to="/">
                        Job Matcher
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#guestNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="guestNavbar"
                    >

                        <ul className="navbar-nav ms-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/about">
                                    About Us
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/log">
                                    Login
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/reg">
                                    Register
                                </Link>
                            </li>

                        </ul>

                    </div>

                </div>

            </nav>

            <Outlet />

        </div>

    );

}

export default GuestLayout;