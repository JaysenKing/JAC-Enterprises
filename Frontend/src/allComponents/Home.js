import {useState} from "react"
import React from 'react'
import JacBkground from "./images/JacBkground.png"
import Met from "./images/Met.png"
import Nasa from "./images/NASA.png"
import SaveButton from "./Buttons/SaveButton"
import FavoriteButton from "./Buttons/FavoriteButton"
import FavoritesList from "./Buttons/FavoritesList"
import NasaButton from "./Buttons/NasaButton.js"


function Home() {
    const [nasaWebsite, setNasaWebsite] = useState("Space: The Next Frontier... but maybe not this year.");
    const [favorites, setFavorites] = useState([]);

    return (
        <div className="Jac-container">
            <img className="jacsbackground" src={JacBkground} alt="CodeBusters"></img>
        <div class="adventureHeading">   
            <h2>Welcome to Jac Enterprises!</h2>
            <br></br>
            <h4>We want you to have the time of your life, 
            <br></br>
            exploring this world inside of our digital space. 
            <br></br>Come and learn about space and history and remember that 
            <br></br>"He/she conquers who conquers him/herself!</h4>
            <br></br>
            <h2>CHOOSE YOUR ADVENTURE!!</h2>
        </div>
        <div className="Button-container">
            <a href="https://spaceplace.nasa.gov/" target="_blank" rel="noopener noreferrer">
            <img className="Button-container-img" src={Nasa} alt="Nasa Click Me"></img></a>

            <a href="https://archived.metmuseum.org/art/online-features/metkids/" target="_blank" rel="noopener noreferrer">
            <img className="Button-container-img" src={Met} alt="MetButton"></img></a>
        </div>
        <div className="favButtons">   
            <NasaButton cupcake={setNasaWebsite}/>
            <p>{nasaWebsite}</p>
            <SaveButton saveProp={nasaWebsite} />
            <FavoriteButton favProp={setFavorites} />
            <FavoritesList favs={favorites} />            
        </div>
        
        </div>

    );
}

export default Home;