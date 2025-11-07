import React from 'react'
// import {useState} from "react"
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css';

import Header from "./allComponents/Header"
import Footer from "./allComponents/Footer"
import Home from "./allComponents/Home"
import About from "./allComponents/About"
import Contact from "./allComponents/Contact"


function App() {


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

      <Footer />
      </div>
    </Router>
  );
}
export default App;
