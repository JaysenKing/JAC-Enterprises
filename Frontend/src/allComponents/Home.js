import React from 'react'
import JacBkground from "./images/JacBkground.png"
import Met from "./images/Met.png"
import Nasa from "./images/NASA.png"



function Home() {
    return (
        <div className="Jac-container">
            <img className="jacsbackground" src={JacBkground} alt="CodeBusters"></img>
        
        <div className="Button-container">
            <img className="Button-container-img" src={Nasa} alt="NasaButton" onClick="nasaBrowser()"></img>
            <img className="Button-container-img" src={Met} alt="MetButton" onClick="metBrowser()"></img>
        </div>            
        </div>
    );
}

export default Home;