import React from 'react'
import {Link} from 'react-router-dom'


function Home() {
    return (
        <React.Fragment>
        <div>
            <h2>Home</h2>
            <Link to='/about'/>
            <Link to='/contact'/>
        </div>
        </React.Fragment>

    );
}

export default Home;