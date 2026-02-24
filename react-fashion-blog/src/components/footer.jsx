import React from "react";
import Navbar from "./navbar";

export default function Footer() {
    return (
    <footer>
        <Navbar NavType="bottom" />
        <p className="copyright">&copy; 2024 Fashion Blog. All rights reserved.</p>
    </footer>
    );   
}