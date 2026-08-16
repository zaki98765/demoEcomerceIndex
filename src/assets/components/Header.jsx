import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { IoIosCart } from "react-icons/io";
import { Link } from 'react-router-dom';
function Header() {
    return (

        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Link to={""}><img style={{ height: '25px' }} src="https://static-assets-web.flixcart.com/ekart-assets/assets/fonts/ekblueLogo.5d833b02742a5342bffd.png" alt="EKART" /></Link>
                <Link to={"cart"} className='btn btn-outline-warning'> <IoIosCart /> Cart</Link>

            </Container>
        </Navbar>

    )
}

export default Header