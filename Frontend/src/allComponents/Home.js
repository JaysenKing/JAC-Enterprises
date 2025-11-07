import React from 'react'
import JacBkground from "./images/JacBkground.png"
import Met from "./images/Met.png"
// import Nasa from "./images/NASA.png"
import NasaButton from './Buttons/NasaButton';


function Home() {
    return (
        <div className="Jac-container">
            <img className="jacsbackground" src={JacBkground} alt="CodeBusters"></img>
        <div class="adventureHeading">   
            <h2>CHOOSE YOUR ADVENTURE!!</h2>
        </div>
        <div className="Button-container">
            <NasaButton />

            <a href="https://archived.metmuseum.org/art/online-features/metkids/">
            <img className="Button-container-img" src={Met} alt="MetButton"></img></a>
        </div>            
        </div>
    );
}

export default Home;

// onClick="https://archived.metmuseum.org/art/online-features/metkids/"
