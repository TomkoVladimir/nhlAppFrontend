import {useEffect, useState} from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";


export const AddMatchPopUp = ({onClose}) => {
    const [players, setPlayers] = useState([]);
    const [teams, setTeams] = useState([]);
    const [newMatch, setNewMatch] = useState({
        matchDate: new Date(),
        htPlayerNickName: '',
        atPlayerNickName: '',
        homeTeam: '',
        awayTeam: '',
        htScore: 0,
        atScore: 0,
        overTime: false,
        seriesId: null
    });

    // Fetch players and teams for dropdowns
    useEffect(() => {
        fetch("http://localhost:8080/api/players")
            .then(res => res.json())
            .then(setPlayers);

        fetch("http://localhost:8080/api/teams")
            .then(res => res.json())
            .then(setTeams);
    }, []);

    const handleSubmit = () => {
        const formattedDate = newMatch.matchDate.toLocaleDateString('en-GB'); // gives dd/mm/yyyy

        fetch("http://localhost:8080/api/matches", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...newMatch, matchDate: formattedDate })
        })
            .then(res => {
                if (res.ok) {
                    onClose(false);
                } else {
                    alert("Failed to add match.");
                }
            });
    };

    return (
        <>
            <div className="popup bg-white p-4 rounded shadow position-absolute top-50 start-50 translate-middle"
                 style={{zIndex: 999, width: '400px'}}>
                <h4 className="mb-3">New Match</h4>

                <div className="mb-3">
                    <label className="form-label m-2">Match Date</label>
                    <DatePicker
                        selected={newMatch.matchDate}
                        onChange={(date) => setNewMatch({ ...newMatch, matchDate: date })}
                        className="form-control"
                        dateFormat="dd/MM/yyyy"
                    />
                </div>

                <select className="form-select mb-2" value={newMatch.htPlayerNickName}
                        onChange={e => setNewMatch({...newMatch, htPlayerNickName: e.target.value})}>
                    <option value="">Select Home Player</option>
                    {players.map((player, index) => (
                        <option key={index} value={player.nickName}>{player.nickName}</option>
                    ))}
                </select>

                <select className="form-select mb-2" value={newMatch.atPlayerNickName}
                        onChange={e => setNewMatch({...newMatch, atPlayerNickName: e.target.value})}>
                    <option value="">Select Away Player</option>
                    {players.map((player, index) => (
                        <option key={index} value={player.nickName}>{player.nickName}</option>
                    ))}
                </select>

                <select className="form-select mb-2" value={newMatch.homeTeam} onChange={e => setNewMatch({...newMatch, homeTeam: e.target.value})}>
                    <option value="">Select Home Team</option>
                    {teams.map(team => (
                        <option key={team.id} value={team.name}>{team.name}</option>
                    ))}
                </select>

                <select className="form-select mb-2" value={newMatch.awayTeam} onChange={e => setNewMatch({...newMatch, awayTeam: e.target.value})}>
                    <option value="">Select Away Team</option>
                    {teams.map(team => (
                        <option key={team.id} value={team.name}>{team.name}</option>
                    ))}
                </select>

                <input type="number" className="form-control mb-2" placeholder="Home Score" value={newMatch.htScore}
                       onChange={e => setNewMatch({...newMatch, htScore: +e.target.value})}/>
                <input type="number" className="form-control mb-2" placeholder="Away Score" value={newMatch.atScore}
                       onChange={e => setNewMatch({...newMatch, atScore: +e.target.value})}/>

                <div className="form-check mb-3">
                    <input className="form-check-input" type="checkbox" checked={newMatch.overTime}
                           onChange={e => setNewMatch({...newMatch, overTime: e.target.checked})}/>
                    <label className="form-check-label">Overtime</label>
                </div>

                <div className="d-flex justify-content-between">
                    <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
                    <button className="btn btn-secondary" onClick={() => onClose(false)}>Cancel</button>
                </div>
            </div>
        </>
    )
}
