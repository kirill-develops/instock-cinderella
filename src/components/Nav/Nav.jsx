import React from "react";
import "./Nav.scss";
import { NavLink } from "react-router-dom";
import instockLogo from "../../assets/logo/InStock-Logo_1x.png";

export default function Nav() {
   return (
      <header className="nav__housing">
         <nav className="nav">
            <NavLink
               to="/"
               className="nav__logo"
            >
               <img
                  className="nav__img"
                  src={instockLogo}
                  alt="InStock"
                  width="auto"
                  height="28"
               />
            </NavLink>
            <ul className="nav__list">
               <li>
                  <NavLink
                     to="/warehouses"
                     className="nav__link"
                     activeClassName="nav__link--active"
                  >
                     Warehouses
                  </NavLink>
               </li>
               <li>
                  <NavLink
                     to="/inventory"
                     className="nav__link"
                     activeClassName="nav__link--active"
                  >
                     Inventory
                  </NavLink>
               </li>
            </ul>
         </nav>
      </header>
   );
}
