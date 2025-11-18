
import React from "react";
import './App.css';
import image from './assets/image.webp';

function Home(){
    return(
        <div className="page home-page">
            <img src={image} className="profile-img"/>
            <h1>Aishwarya</h1>
            <p>I am a passionate developer building projects with React, Modern UI and clean code</p>
        </div>
    )
}
export default Home;