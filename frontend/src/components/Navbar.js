import React from 'react';
import { Link } from 'react-router-dom';
import {useAuth} from "./auth/AuthContext";

const Navbar = () => {

    const { isAuthenticated, logout } = useAuth();
    const handleLogout = () => {
        logout();
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Gstages 2024</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        {isAuthenticated && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/students">Students</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/stages">Stages</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/enterprises">Entreprises</Link>
                                </li>
                            </>
                        )}
                    </ul>
                    {isAuthenticated && (
                        <button
                            className="btn btn-outline-light ms-auto"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    )}

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
