import React from "react";
import Footer from "./footer";
import Header from "./header";
import Navbar from "./navbar";
import Article from "./article";


export default function Homepage() {
    return (
        
    <div className="container mt-5 mx-auto border-start border-5">
        <Header />
        <main className="row">
            <Article date="12/15/2021" title="Id Est Laborum" imageSrc="https://ps-react-curriculum.herokuapp.com/fashionblog/blog-image-1.jpg" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." />

            <Article date="01/01/2001" title="Ut Hendrerit Semper" imageSrc="https://ps-react-curriculum.herokuapp.com/fashionblog/blog-image-2.jpg" content="Duis ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." />
        
        </main>
        <Footer />
    </div>
    
    );
}