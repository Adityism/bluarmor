import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import './Layout.css';

// Import images (logoutIcon is now removed)
import backgroundImage from '../assets/bluarmor-helmet.webp';
import logoImage from '../assets/logo.png';

const Layout = ({ children, isLoggedIn, isWebView }) => {
    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Failed to sign out", error);
        }
    };

    return (
        <div className="layout-container" style={{ backgroundImage: `url(${backgroundImage})` }}>
            <img src={logoImage} alt="BluArmor Logo" className="logo" />

            {isLoggedIn && !isWebView &&(
                <button onClick={handleSignOut} className="logout-button">
                    Sign Out
                </button>
            )}

            <div className="overlay"></div>
            <div className="content-wrapper">
                {children}
            </div>
        </div>
    );
};

export default Layout;