import React from 'react'
import JacBkground from "./images/JacBkground.png"
import Met from "./images/Met.png"
import Nasa from "./images/NASA.png"


function Home() {
    return (
        <div className="Jac-container">
            <img className="jacsbackground" src={JacBkground} alt="CodeBusters"></img>
        <div class="adventureHeading">   
            <h2>CHOOSE YOUR ADVENTURE!!</h2>
        </div>
        <div className="Button-container">
            <a href="https://spaceplace.nasa.gov/">
            <img className="Button-container-img" src={Nasa} alt="NasaButton"></img></a>

            <a href="https://archived.metmuseum.org/art/online-features/metkids/">
            <img className="Button-container-img" src={Met} alt="MetButton"></img></a>
        </div>            
        </div>
    );
}

export default Home;

// onClick="https://archived.metmuseum.org/art/online-features/metkids/"
