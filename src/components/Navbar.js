import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <nav className="navbar navbar-expand-md fixed-top bg-white">
      <div className="container my-2">
        <Link 
          to="/" 
          className="navbar-brand text-dark font-weight-bold"
          onClick={() => window.scrollTo(0, 0)}
        >
          MyPortfolio
        </Link>
        <button className="btn btn-sm btn-outline-secondary ml-3 rounded-circle font-weight-bold" onClick={toggleTheme}>
          {isDarkMode ? <i className="fas fa-sun text-warning"></i> : <i className="fas fa-moon text-dark"></i>}
        </button>
        <Link to="/contact" className="ml-auto mx-3">
          <button className="btn btn-outline-info">Contact me</button>
        </Link>

        <button
          className="navbar-toggler"
          data-toggle="collapse"
          data-target="#collapseNav"
        >
          <span className="fas fa-bars text-dark"></span>
        </button>

        <div className="collapse navbar-collapse flex-grow-0" id="collapseNav">
          <div className="navbar-nav">
            <Link
              to="/"
              className="nav-item nav-link text-dark h6 mx-1 my-auto"
              onClick={() => window.scrollTo(0, 0)}
            >
              Home
            </Link>
            <Link
              to="/allprojects"
              className="nav-item nav-link text-dark h6 mx-1 my-auto"
            >
              Projects
            </Link>
            <a
              href="/#about"
              className="nav-item nav-link text-dark h6 mx-1 my-auto"
              onClick={(e) => {
                const el = document.getElementById('about');
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              About
            </a>
            {/* 
            <Link
              to="/allblogs"
              className="nav-item nav-link text-dark h6 mx-1 my-auto"
            >
              Blogs
            </Link>
            */}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
