import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/Sravan-logo.webp";
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import SvgIcon from '@mui/material/SvgIcon';
import Icon from '@mui/material/Icon';

import "../styles/navbar.css";

function Navbar() {
  return (
    <div class= "header container text-center">
      <div className="d-flex justify-content-evenly align-items-center">
      <div class="logo"><a href="/"><img src={logo} alt=" Sravan" /></a></div>
      <div class="nav ">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Button variant="outlined"><a href="tel:6300892375">contact</a></Button>
      </div>
      <div class="social-icon">
        <a href="/"><Icon className="bi bi-github" fontSize="large" /></a>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
