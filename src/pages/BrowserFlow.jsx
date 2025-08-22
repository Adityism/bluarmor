// src/pages/BrowserFlow.jsx

// import React, { useState, useEffect } from 'react';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase';

// import Loading from '../components/Loading';
// import SocialSignIn from './SocialSignIn';
// import MainAppFlow from './MainAppFlow';

// const BrowserFlow = () => {
//     const [user, setUser] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);

//     useEffect(() => {
//         const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//             setUser(currentUser);
//             setIsLoading(false);
//         });
//         return () => unsubscribe();
//     }, []);

//     // This is the original logic for a browser user
//     if (isLoading) {
//         return <Loading />;
//     }

//     if (user) {
//         return <MainAppFlow user={user} />;
//     }

//     return <SocialSignIn />;
// };

// export default BrowserFlow;

// src/pages/BrowserFlow.jsx

import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

import Loading from '../components/Loading';
import SocialSignIn from './SocialSignIn';
import MainAppFlow from './MainAppFlow';

const BrowserFlow = ({ isWebView }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setIsLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (isLoading) {
        return <Loading />;
    }

    if (user) {
        // Once the user is logged in, render the main application flow.
        // We pass an empty prefilledData object because in the browser flow,
        // the user is expected to fill out the form manually.
        return <MainAppFlow user={user} prefilledData={{}} isWebView={isWebView} />;
    }

    return <SocialSignIn />;
};

export default BrowserFlow;