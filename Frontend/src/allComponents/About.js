import React from 'react'
import {Link} from 'react-router-dom'



function About() {
    return (
        <React.Fragment>
            <div>
                <h2>About</h2>
                <Link to='/home'/>
                <Link to='/contact'/>
            </div>
        </React.Fragment>

    );
}

export default About;