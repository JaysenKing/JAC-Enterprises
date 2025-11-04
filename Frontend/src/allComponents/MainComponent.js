import React from 'react'
import Header from './Header'
import Footer from './Footer'

import About from './About'
import Home from './Home'
import Contact from './Contact'

import {Switch, Route, Redirect, withRouter} from 'react-router-dom'

function Main () {
    return (
        <React.Fragment>

        <Header/>

        <Switch>
            <Route path='/home' allComponents={Home}/>
            <Route path='/about' allComponents={About}/>
            <Route path='/contact' allComponents={Contact}/>
            <Redirect to='/home'/>
        </Switch>

        <Footer/>
        
        </React.Fragment>
    )
}

export default withRouter(Main);