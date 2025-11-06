import React from 'react'
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header>
            <nav className="nav-list">
                <Link to="/">Home</Link>
                <Link to="about">About</Link>
                <Link to="contact">Contact</Link>
            </nav>
        </header>
    );
}

export default Header;