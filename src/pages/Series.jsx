import React, {useEffect, useState} from 'react'
import Sidebar from "../components/Sidebar.jsx";
import {Navbar} from "../components/Navbar.jsx";
import {useNavigate} from "react-router-dom";
import {AddSeriesPopUp} from "../components/AddSeriesPopUp.jsx";

const Series = () => {
    const [seriesList, setSeriesList] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:8080/api/series")
            .then(res => res.json())
            .then(setSeriesList)
            .catch(err => console.error("Failed to fetch series", err));
    }, []);

    return (
        <Sidebar>
            <Navbar>
                <div className="series-bg p-4 text-white">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <h2 className="m-5 text-center">Series</h2>

                        <button className="btn btn-primary mb-4 justify-content-center" onClick={() => setShowPopup(true)}>
                            + Add Series
                        </button>
                        {showPopup && <AddSeriesPopUp onClose={setShowPopup}></AddSeriesPopUp>}
                        {seriesList.map(series => (
                            <div key={series.seriesId}
                                 onClick={() => navigate(`/series/${series.seriesId}`)}
                                 className="responsive-width-series mb-4 rounded-5 p-3 text-white"
                                 style={{
                                     cursor: 'pointer',
                                     backgroundColor: series.completed ? 'rgba(30, 130, 76, 0.90)' : 'rgba(0, 0, 0, 0.80)',
                                     boxShadow: '0 4px 12px rgba(0, 0, 0, 0.9)',
                                 }}
                            >
                                <div className="d-flex flex-column align-items-center">
                                    <h6 className="text-white">{new Intl.DateTimeFormat('en-GB').format(new Date(series.createdAt))}</h6>
                                    <div className="d-flex flex-row justify-content-center gap-4">
                                        <div className="d-flex flex-column justify-content-center align-items-center text-center">
                                            <h5 className="text-white mb-4 mt-3">{series.playerOneNickName}</h5>
                                                <p className="text-white text-center">{series.teamOneName.name}</p>
                                                <img src={series.teamOneName.logo}
                                                     alt={series.teamOneName.name}
                                                     style={{width: '60px', height: '60px'}}
                                                     loading="lazy"/>
                                        </div>
                                        <div className="d-flex flex-column justify-content-center align-items-center mx-4">
                                            <h2>:</h2>
                                        </div>
                                        <div className="d-flex flex-column justify-content-center align-items-center text-center">
                                            <h5 className="text-white mb-4 mt-3">{series.playerTwoNickName}</h5>
                                            <p className="text-white">{series.teamTwoName.name}</p>
                                            <img src={series.teamTwoName.logo}
                                                 alt={series.teamTwoName.name}
                                                 style={{width: '60px', height: '60px'}}
                                                 loading="lazy"/>
                                        </div>
                                    </div>
                                    <p className="text-white mt-3">{series.completed ? series.winner + " 🏆" : "In progress ⌛️"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Navbar>
        </Sidebar>
    )
}

export default Series