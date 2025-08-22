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
import { getRedirectResult, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

import Loading from '../components/Loading';
import SocialSignIn from './SocialSignIn';
import MainAppFlow from './MainAppFlow';

const BrowserFlow = ({ isWebView }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const processAuth = async () => {
            try {
                // This checks if the user is returning from a sign-in redirect
                const result = await getRedirectResult(auth);
                if (result) {
                    // User successfully signed in. 
                    // The onAuthStateChanged listener below will handle setting the user state.
                    console.log("Firebase redirect result processed successfully.", result.user);
                }
            } catch (error) {
                // This can happen if the user closes the sign-in window
                // or if there are configuration errors.
                console.error("Error processing Firebase redirect result:", error);
            }

            // This is the primary listener for auth state.
            // It will fire right away with the cached user (if any), 
            // and again after getRedirectResult completes.
            const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
                setUser(currentUser);
                setIsLoading(false);
            });

            // Cleanup listener on component unmount
            return () => unsubscribe();
        };

        processAuth();
    }, []);

    if (isLoading) {
        return <Loading />;
    }

    if (user) {
        // Once the user is logged in, render the main application flow.
        return <MainAppFlow user={user} prefilledData={{}} isWebView={isWebView} />;
    }

    return <SocialSignIn />;
};

export default BrowserFlow;