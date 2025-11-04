import React from 'react'
import {Link} from 'react-router-dom'



function Contact() {
    return (
        <React.Fragment>    
            <div>
                <h2>Contact</h2>
                <p>This is the contact page.</p>
                <ul>Neal Billig</ul>
                <ul>Kayla Buckner</ul>
                <ul>Jaysen King</ul>
                <ul>Marbue Norman</ul>
                <ul>Danielle Siegel</ul>
            </div>
            <Link to='/home'/>
            <Link to='/about'/>
        </React.Fragment>
    );
}

export default Contact;