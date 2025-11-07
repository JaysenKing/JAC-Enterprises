import React from 'react'
// import {useState} from "react"
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css';

import Header from "./allComponents/Header"
import Footer from "./allComponents/Footer"
import Home from "./allComponents/Home"
import About from "./allComponents/About"
import Contact from "./allComponents/Contact"
// import SaveButton from "./allComponents/Buttons/SaveButton";
// import FavoriteButton from "./allComponents/Buttons/FavoriteButton";
// import FavoritesList from "./allComponents/Buttons/FavoritesList";
// import NasaButton from "./allComponents/Buttons/NasaButton.js"

function App() {
// const [nasaWebsite, setNasaWebsite] = useState("Initial site value");
// const [favorites, setFavorites] = useState([]);

  return (
    <Router> 
      <div className="app-container"> 
        <Header /> 
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* <NasaButton cupcake={setNasaWebsite}/>
        <p>{nasaWebsite}</p>
      <SaveButton saveProp={nasaWebsite} />
      <FavoriteButton favProp={setFavorites} />
      <FavoritesList favs={favorites} />  */}

      <Footer />
      </div>
    </Router>
  );
}
export default App;

// In MainComponent
// import React from 'react'
// import Header from './Header'
// import Footer from './Footer'

// import About from './About'
// import Home from './Home'
// import Contact from './Contact'

// import {Switch, Route, Redirect, withRouter} from 'react-router-dom'

// function Main () {
//     return (
//         <React.Fragment>

//         <Header/>

//         <Switch>
//             <Route path='/home' allComponents={Home}/>
//             <Route path='/about' allComponents={About}/>
//             <Route path='/contact' allComponents={Contact}/>
//             <Redirect to='/home'/>
//         </Switch>

//         <Footer/>
        
//         </React.Fragment>
//     )
// }

// export default withRouter(Main);
// img src={Nasa} alt="nasaButton"></img>
//       </div>   */
