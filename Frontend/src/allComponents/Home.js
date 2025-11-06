import React from 'react'
import JacBkground from "./images/JacBkground.png"
// import NasaButton from "./allComponents/Buttons"
// import Nasa from "./allComponents/images/nasa.png"



function Home() {
    return (
        <div className="Jac-container">
            <img className="jacsbackground" src={JacBkground} alt="CodeBusters"></img>
        <div className="Button-container">

            <img src="Frontend/src/allComponents/images/nasa.png" alt="NasaButton" onClick="nasaBrowser()"></img>
            <img src="Frontend/src/allComponents/images/Met.png" alt="MetButton" onClick="metBrowser()"></img>
        </div>            
        </div>
    );
}

export default Home;