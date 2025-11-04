import {BrowserRouter as Router, Link, Routes, Route} from 'react-router-dom'
import React from 'react'

import About from "./About"
import Contact from "./Contact"


function Home() {
    return (
        <Router>
            <div>
                <nav>
                    <h2>Home</h2>
                        <ul>
                            <li>
                                <Link to="about">About</Link>
                            </li>
                            <li>
                                <Link to="contact">Contact</Link>
                            </li>
                        </ul>
                </nav>
    <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
    </Routes>
        
            </div>
        </Router>

    );
}

export default Home;
