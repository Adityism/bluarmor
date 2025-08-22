// src/components/Loading.jsx

import React from 'react';
import './Loading.css';
import logoImage from '../assets/logo.png';

const Loading = () => {
    return (
        <div className="loading-container">
            <img src={logoImage} alt="Loading..." className="loading-logo" />
        </div>
    );
};

export default Loading;