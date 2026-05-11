
import React from "react";

export default function Navbar() {
  return (
    <nav className="topnav">
      <div className="nav-inner">
        <a className="logo" href="/about">
          <span className="dot"></span>FIMAN
        </a>

        <ul className="menu">
          <li>
            <a className="active" href="#">
              Home
            </a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/blogs">Blogs</a>
          </li>
          <li>
            <a href="/contact">ContactUs</a>
          </li>
        </ul>

        <div className="auth">
          <a className="btn-outline" href="#login">
            Login/Register
          </a>
        </div>
      </div>
    </nav>
  );
}
