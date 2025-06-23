import React, {useEffect, useState} from 'react'
import {AddMatchPopUp} from "../components/AddMatchPopUp.jsx";
import Sidebar from "../components/Sidebar.jsx";
import {Navbar} from "../components/Navbar.jsx";

const Overall = () => {
    const [matches, setMatches] = useState([]);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        fetch("http://localhost:8080/api/matches")
            .then(response => response.json())
            .then(data => setMatches(data))
            .catch(error => console.error("Error fetching matches:", error));
    }, []);

    return (
        <Sidebar>
            <Navbar>
                <div className="overall-bg position-relative" style={{height: '100vh'}}>
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <h2 className="text-white mb-4 text-center p-3">Match Results</h2>
                        <button className="btn btn-primary mb-4 justify-content-center" onClick={() => setShowPopup(true)}>
                            + Add Match
                        </button>

                        {showPopup && <AddMatchPopUp onClose={setShowPopup}></AddMatchPopUp>}
                        <div className="m-5 rounded-4 overflow-hidden border border-light">
                            <div style={{maxHeight: '75vh', overflowY: 'auto'}}>
                                <table className="table table-bordered table-dark text-center align-middle">
                                    <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Home Player</th>
                                        <th>Away Player</th>
                                        <th>Home Team</th>
                                        <th>Away Team</th>
                                        <th>Score</th>
                                        <th>OT</th>
                                        <th>HT Points</th>
                                        <th>AT Points</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {matches.slice().reverse().map((match, index) => (
                                        <tr key={index}>
                                            <td>{match.matchDate}</td>
                                            <td style={{
                                                color: match.htPoints > 1 ? 'palegreen' : match.htPoints == null ? 'white' : 'indianred',
                                                fontWeight: match.htPoints > 1 ? 'bold' : '',
                                            }}>{match.htPlayerNickName}</td>
                                            <td style={{
                                                color: match.atPoints > 1 ? 'palegreen' : match.atPoints == null ? 'white' : 'indianred',
                                                fontWeight: match.atPoints > 1 ? 'bold' : '',
                                            }}>{match.atPlayerNickName}</td>
                                            <td>{match.homeTeam}</td>
                                            <td>{match.awayTeam}</td>
                                            <td>{match.htScore} : {match.atScore}</td>
                                            <td>{match.overTime ? "Yes" : ""}</td>
                                            <td>{match.htPoints}</td>
                                            <td>{match.atPoints}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </Navbar>
        </Sidebar>
    )
}

export default Overall