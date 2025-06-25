import React, {useEffect, useState} from 'react'
import Sidebar from "../components/Sidebar.jsx";
import {Navbar} from "../components/Navbar.jsx";
import {useNavigate} from "react-router-dom";
import {AddPlayOffPopUp} from "../components/AddPlayOffPopUp.jsx";

const Playoff = () => {
    const [playOffList, setPlayOffList] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [reload, setReload] = useState(false);
    const navigate = useNavigate();
    const [offset, setOffset] = useState(0);
    const limit = 5;

    useEffect(() => {
        fetchPlayOffs(0); // on mount, load first batch
    }, [reload]);

    const fetchPlayOffs = (offsetValue) => {
        fetch(`http://localhost:8080/api/playoffs?limit=${limit}&offset=${offsetValue}`)
            .then(res => res.json())
            .then(data => {
                if (offsetValue === 0) {
                    setPlayOffList(data); // initial load
                } else {
                    setPlayOffList(prev => [...prev, ...data]); // append
                }
                setOffset(offsetValue);
            })
            .catch(err => console.error("Error fetching playoffs", err));
    };

    const handleLoadMore = () => {
        fetchPlayOffs(offset + limit);
    };

    return (
        <Sidebar>
            <Navbar>
                <div className="playoff-bg p-4 text-white">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <h2 className="m-5 text-center">Play-Off</h2>
                        <button className="btn btn-primary mb-4 justify-content-center rounded-5" onClick={() => setShowPopup(true)}>
                            + New Play-Off
                        </button>
                        {showPopup && <AddPlayOffPopUp onClose={setShowPopup} setReload={setReload}></AddPlayOffPopUp>}
                        {playOffList.length > 0 ? (
                            <div className="d-flex flex-column align-items-center"
                                 style={{
                                     Height: '100vh',
                                     overflowY: 'auto',
                                     padding: '20px',
                                     width: '100%',
                                 }}>
                                {playOffList.map(playOff => (
                                    <div key={playOff.playoffId}
                                        /*onClick={() => navigate(`/series/${series.seriesId}`)}*/
                                         className="responsive-width-series mb-4 rounded-5 p-3 text-white"
                                         style={{
                                             cursor: 'pointer',
                                             backgroundColor: playOff.finalsCompleted ? 'rgba(30, 130, 76, 0.90)' : 'rgba(0, 0, 0, 0.90)',
                                         }}
                                    >
                                        <div className="d-flex flex-column align-items-center">
                                            <h6 className="text-white">{new Intl.DateTimeFormat('en-GB').format(new Date(playOff.createdAt))}</h6>
                                            <h5 className="text-white mb-4 mt-3">{playOff.playoffTitle}</h5>

                                            <p className="text-white mt-3">{playOff.finalsCompleted ? playOff.winner + " 🏆" : "In progress ⌛️"}</p>
                                        </div>
                                    </div>
                                ))}
                                {playOffList.length % limit === 0 && (
                                    <div className="d-flex justify-content-center">
                                        <button className=" btn btn-outline-light m-2 p-1 px-3 rounded-5"
                                                onClick={handleLoadMore}>
                                            Load More
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <h3 className="text-center text-white bg-dark p-3 rounded-5">Loading series... ⏳</h3>
                        )}
                    </div>
                </div>
            </Navbar>
        </Sidebar>
    )
}

export default Playoff