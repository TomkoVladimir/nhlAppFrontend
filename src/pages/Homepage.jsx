import React from 'react'
import logo from '../assets/nhlLogo.png'

const Homepage = () => {
    return (
        <div className="homepage-bg d-flex align-items-center justify-content-center">
            <div className="d-flex flex-row justify-content-around align-items-center ">
                <div className="bg-primary w-25">
                    <p>cau</p>
                    <p>cau</p>
                    <p>cau</p>
                    <p>cau</p>
                    <p>cau</p>
                </div>
                <img className="w-25 h-75"
                     src={logo}
                     alt="Logo"
                ></img>
            </div>
        </div>
    )
}

export default Homepage