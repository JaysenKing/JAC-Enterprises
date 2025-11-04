import React from 'react'
import Header from './Header'
import Footer from './Footer'

import About from './About'
import Home from './Home'
import Contact from './Contact'

function Main () {
    return (
        <React.Fragment>
            <Header/>
            <Home/>
            <About/>
            <Contact/>
            <Footer/>
        </React.Fragment>
    )
}

export default Main;