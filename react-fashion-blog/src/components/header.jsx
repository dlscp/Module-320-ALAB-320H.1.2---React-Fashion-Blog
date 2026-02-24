import React from "react";
import Navbar from "./navbar";

export default function Header() {
    return (
    <header>
        <h1 className="display-1 mb-1">Fashion Blog</h1>
        <h2 className="display-5 ">Blog Subtitle</h2>
        <Navbar NavType="top" />
    </header>
    );   
}