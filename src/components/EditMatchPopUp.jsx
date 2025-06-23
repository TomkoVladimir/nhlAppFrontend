import React, { useState } from 'react';

export const EditMatchPopUp = ({ match, onClose, onSubmit }) => {
    const [htScore, setHtScore] = useState(match.htScore);
    const [atScore, setAtScore] = useState(match.atScore);
    const [overTime, setOverTime] = useState(match.overTime || false);

    const handleSave = () => {
        fetch(`http://localhost:8080/api/matches/${match.id}/finish?htScore=${htScore}&atScore=${atScore}&overTime=${overTime}`, {
            method: 'PUT'
        })
            .then(res => {
                if (res.ok) {
                    onSubmit(); // trigger refetch or update
                    onClose();  // close popup
                } else {
                    alert("Failed to update match.");
                }
            });
    };

    return (
        <div className="popup bg-white p-4 rounded shadow position-absolute top-50 start-50 translate-middle"
             style={{zIndex: 999, width: '400px'}}>
            <h4 className="mb-3 text-dark">Edit Match #{match.id}</h4>

            <input type="number" className="form-control mb-2" placeholder="Home Score" value={htScore}
                   onChange={e => setHtScore(e.target.value)}/>
            <input type="number" className="form-control mb-2" placeholder="Away Score" value={atScore}
                   onChange={e => setAtScore(e.target.value)}/>

            <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" checked={overTime} id="otCheck"
                       onChange={e => setOverTime(e.target.checked)}/>
                <label className="form-check-label" htmlFor="otCheck">Overtime</label>
            </div>
            <div className="d-flex justify-content-between">
                <button className="btn btn-primary" onClick={handleSave}>Submit</button>
                <button className="btn btn-secondary" onClick={() => onClose(false)}>Cancel</button>
            </div>
        </div>
    )
        ;
};