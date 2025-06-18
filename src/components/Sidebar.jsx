import React from 'react'
import {NavLink} from "react-router-dom";
import logo from "../assets/miniLogo.png"; // Adjust the path as necessary

const Sidebar = ({ children }) => {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-sm-auto bg-dark">
                    <div className="d-flex flex-sm-column flex-row flex-nowrap bg-dark justify-content-between align-items-center h-100">
                        <ul className="nav flex-column d-flex text-center justify-content-around w-100">
                            <li>
                                <NavLink to="/" className="nav-link text-info p-4" title="" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Icon-only">
                                    <img src={logo} alt="NHL Logo" style={{ width: '50px', height: '50px' }} />
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/overall"title="overall" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Dashboard"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }>
                                    <i className="bi bi-table fs-4"></i>
                                    <p>Overall</p>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/stats" title="" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Products"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }>
                                    <i className="bi bi-bar-chart fs-4"></i>
                                    <p>Stats</p>
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/series" title="" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Home"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }>
                                    <i className="bi bi-people fs-4"></i>
                                    <p>Series</p>
                                </NavLink>
                            </li>
                        </ul>
                        <ul className="nav flex-column d-flex text-center justify-content-around w-100">
                            <li>
                                <NavLink to="/playoff" title="Play-off" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Customers"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }>
                                    <i className="bi bi-trophy-fill fs-4"></i>
                                    <p>Play-off</p>
                                </NavLink>
                            </li>
                        </ul>
                        <ul className="nav flex-column d-flex text-center justify-content-around w-100">
                            <li>
                                <NavLink to="/teams" title="Teams" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Orders"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }
                                >
                                    <i className="bi bi-dice-5 fs-4"></i>
                                    <p>Teams</p>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/players" title="Add player" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Orders"
                                         className={({ isActive }) =>
                                             isActive ? "nav-link text-primary" : "nav-link text-light"
                                         }>
                                    <i className="bi bi-person-add fs-4"></i>
                                    <p>Add player</p>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="col-sm p-0 min-vh-100">
                    {children}
                </div>
            </div>
        </div >
    )
}

export default Sidebar