import React from 'react'
import Sidebar from "../components/Sidebar.jsx";
import {Navbar} from "../components/Navbar.jsx";

const Stats = () => {
    return (
        <Sidebar>
            <Navbar>
                <div className="stats-bg">Stats</div>
            </Navbar>
        </Sidebar>
    )
}

export default Stats