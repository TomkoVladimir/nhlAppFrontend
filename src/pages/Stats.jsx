import React, {useEffect, useState} from 'react'
import Sidebar from "../components/Sidebar.jsx";
import {Navbar} from "../components/Navbar.jsx";

const Stats = () => {
    const [stats, setStats] = useState([]);
    const [favTeams, setFavTeams] = useState([]);
    const [mergedData, setMergedData] = useState([]);

    useEffect(() => {
        // Fetch stats
        fetch('http://localhost:8080/api/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(console.error);

        // Fetch favorite teams
        fetch('http://localhost:8080/api/player-team-counters/favouriteTeams')
            .then(res => res.json())
            .then(data => setFavTeams(data))
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (stats.length && favTeams.length) {
            // Merge by playerId
            const merged = stats.map(stat => {
                const favTeam = favTeams.find(team => team.nickName === stat.player);
                return {
                    ...stat,
                    favTeam: favTeam ? favTeam.team : null,
                };
            });
            setMergedData(merged);
        }
    }, [stats, favTeams]);

    return (
        <Sidebar>
            <Navbar>
                <div className="stats-bg">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <h2 className="text-white mb-4 text-center p-3">Statistics of Players</h2>
                        {stats.length > 0 ? (
                            <div className=" rounded-4 overflow-hidden border border-light px-2 pt-2 bg-dark">
                                <div style={{
                                    maxHeight: '75vh',
                                    overflowY: 'auto',
                                    overflowX: 'auto',
                                    backgroundColor: 'rgba(0, 0, 0, 0.80)',
                                }}>
                                    <div className="table-responsive table-width-responsive">
                                        <table className="table custom-striped table-dark text-center align-middle m-0">
                                            <thead>
                                            <tr>
                                                <th>Nickname</th>
                                                <th>Favorite Team</th>
                                                <th title="Games Played">GP</th>
                                                <th title="Wins">W</th>
                                                <th title="Losses">L</th>
                                                <th title="Overtime Wins">OTW</th>
                                                <th title="Overtime Losses">OTL</th>
                                                <th title="Points">PTS</th>
                                                <th title="Goals For">GF</th>
                                                <th title="Goals Against">GA</th>
                                                <th title="Goal Difference">DIFF</th>
                                                <th title="Points per Game">PPG</th>
                                                <th title="Goals For per Game">GFPG</th>
                                                <th title="Goals Against per Game">GAPG</th>
                                                <th title="Win percentage">W%</th>
                                                <th title="Loss percentage">L%</th>

                                            </tr>
                                            </thead>
                                            <tbody>
                                            {[...mergedData]
                                                .sort((a, b) => (b.points / b.matchesPlayed) - (a.points / a.matchesPlayed))
                                                .map((player, index) => (
                                                    <tr key={index}>
                                                        <td>{player.player}</td>
                                                        <td>
                                                            {player.favTeam ? (
                                                                <div className="d-flex align-items-center justify-content-center gap-2">
                                                                    <img
                                                                        src={player.favTeam.logo}
                                                                        alt={player.favTeam.name}
                                                                        style={{width: '30px', height: '30px'}}
                                                                        loading="lazy"
                                                                    />
                                                                    <span>{player.favTeam.name}</span>
                                                                </div>
                                                            ) : (
                                                                'N/A'
                                                            )}
                                                        </td>
                                                        <td>{player.matchesPlayed}</td>
                                                        <td>{player.wins}</td>
                                                        <td>{player.losses}</td>
                                                        <td>{player.extraTimeWins}</td>
                                                        <td>{player.extraTimeLosses}</td>
                                                        <td>{player.points}</td>
                                                        <td>{player.scoredGoals}</td>
                                                        <td>{player.concededGoals}</td>
                                                        <td>{player.scoredGoals - player.concededGoals}</td>
                                                        <td className="bg-light text-dark">{(player.points / player.matchesPlayed).toFixed(2)}</td>
                                                        <td>{(player.scoredGoals / player.matchesPlayed).toFixed(2)}</td>
                                                        <td>{(player.concededGoals / player.matchesPlayed).toFixed(2)}</td>
                                                        <td>{((player.wins + player.extraTimeWins) / player.matchesPlayed).toFixed(2)}</td>
                                                        <td>{((player.losses + player.extraTimeLosses) / player.matchesPlayed).toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <h3 className="text-center text-white bg-dark p-3 rounded-5">Loading stats... ⏳</h3>
                        )}
                    </div>
                </div>
            </Navbar>
        </Sidebar>
    )
}

export default Stats