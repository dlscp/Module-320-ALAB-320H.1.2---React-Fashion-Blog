import React from "react";

export default function Navbar({NavType}) {
    const TopNav = "navbar navbar-expand-sm bg-white border-bottom mb-3";
    const TNavLabel = "Main Navigation";
    const TNavItem = "nav-link tp-nav";
    const BtmNav = "navbar navbar-expand-sm bg-white mb-1";
    const BNavLabel = "Secondary Navigation";
    const BNavItem = "nav-link btm-nav";   
    
    let NavClass;
    let NavLabel;
    let NavItem;

    if (NavType === "top") {
        NavClass = TopNav;
        NavLabel = TNavLabel;
        NavItem = TNavItem;
    }
    else if (NavType === "bottom") {
        NavClass = BtmNav;
        NavLabel = BNavLabel;
        NavItem = BNavItem;        
    }

    return (
      <nav
        className={NavClass}
        aria-label={NavLabel}
        role="navigation"
      >
        <div className="container-fluid">
          <ul className="navbar-nav nav-underline">
            <li className="nav-item">
              <a className={NavItem} href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className={NavItem} href="#">
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className={NavItem} href="#">
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className={NavItem} href="#">
                Promos
              </a>
            </li>
            <li className="nav-item">
              <a className={NavItem} href="#">
                Stores
              </a>
            </li>
            <li className="nav-item">
              <a className={NavItem} href="#">
                About
              </a>
            </li>
          </ul>
        </div>
      </nav>
    );
}

