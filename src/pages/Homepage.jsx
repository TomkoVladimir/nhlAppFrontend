import React, {useEffect, useState} from 'react'
import logo from '../assets/nhlLogo.png'
import {Navbar} from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Homepage = () => {
    const [allStats, setAllStats] = useState([])

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/stats/efficiency");
                if (!response.ok) {
                    throw new Error("Failed to fetch stats");
                }
                const data = await response.json();
                setAllStats(data);
            } catch (error) {
                console.error("Error fetching all stats:", error);
            }
        };

        fetchStats();
    }, []);

    return (
        <Sidebar>
            <Navbar>
                <div className="homepage-bg" style={{height: '100vh'}}>
                    <div className="topPlayers p-5 rounded-5"
                         style={{marginLeft: '200px', marginBottom: '25px', backgroundColor: 'rgba(0, 0, 0, 0.8)'}}>
                        <h2 className="mb-4"> Top players</h2>
                        {allStats.length > 0 ? (
                            <table style={{width: '100%'}}>
                                <thead>
                                <tr>
                                    <th style={{padding: '8px'}}>#</th>
                                    <th style={{padding: '8px'}}>Player</th>
                                    <th style={{padding: '8px'}}>Efficiency</th>
                                </tr>
                                </thead>
                                <tbody>
                                {allStats.map((player, index) => (
                                    <tr key={index}>
                                        <td style={{padding: '8px'}}>{index + 1}</td>
                                        <td style={{padding: '8px'}}>{player.playerName}</td>
                                        <td style={{padding: '8px', textAlign: 'right'}}>{player.efficiency.toFixed(2)}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>Loading player stats...</p>
                        )}
                    </div>
                    <img className="logo"
                         style={{marginRight: '200px', marginTop: '50px'}}
                         src={logo}
                         alt="Logo"
                    ></img>
                </div>
            </Navbar>
        </Sidebar>

    )
}

export default Homepage