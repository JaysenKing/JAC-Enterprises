import {BrowserRouter as Router, Link, Routes, Route} from 'react-router-dom'
import './App.css';

import About from "./allComponents/About"
import Contact from "./allComponents/Contact"

function App() {
  return (
    <div className="App">
    <Router>
      <div>
      <app-header>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="about">About</Link>
          </li>
          <li>
            <Link to="contact">Contact</Link>
          </li>
        </ul>
      </app-header>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    <img src="./Frontend/public/JacBkground.png" alt=""/>

    </div>
    </Router>
    </div>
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