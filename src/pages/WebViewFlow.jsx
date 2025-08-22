// // src/pages/WebViewFlow.jsx

// import React, { useState, useEffect } from 'react';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase';

// import Campaign from './Campaign';
// import Register from './Register';
// import Offer from './Offer';
// import MainAppFlow from './MainAppFlow'; // We can simplify this soon

// const WebViewFlow = ({ prefilledData, isWebView }) => {
//     const [user, setUser] = useState(null);
//     const [isReadyToProceed, setIsReadyToProceed] = useState(false);

//     // --- NEW STATE TO MANAGE THE OFFER PAGE ---
//     // const [skipToOffer, setSkipToOffer] = useState(false);
//     // const [directDiscountCode, setDirectDiscountCode] = useState(null);

//     const [offerState, setOfferState] = useState({
//         skipToOffer: false,
//         discountCode: null,
//         isRedeemed: false
//     });

//     useEffect(() => {
//         const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//             setUser(currentUser);
//         });
//         return () => unsubscribe();
//     }, []);

//     const handleContinue = (result) => {
//         if (result.skipToOffer) {
//             // Store the entire result object
//             setOfferState({
//                 skipToOffer: true,
//                 discountCode: result.discountCode,
//                 isRedeemed: result.isRedeemed
//             });
//         }
//         setIsReadyToProceed(true);
//     };

//     // If we have a user and are ready to proceed...
//     if (user && isReadyToProceed) {
//         if (offerState.skipToOffer) {
//             // Pass all the relevant props down to the Offer component
//             return (
//                 <Offer
//                     user={user}
//                     isLoggedIn={!!user}
//                     discountCode={offerState.discountCode}
//                     isWebView={isWebView}
//                     isRedeemed={offerState.isRedeemed} // <-- Pass the new flag
//                 />
//             );
//         }
//         // The MainAppFlow will render the Register page
//         return <MainAppFlow user={user} prefilledData={prefilledData} isWebView={isWebView} />;
//     }

//     return <Campaign onContinue={handleContinue} />;
// };

// export default WebViewFlow;

// src/pages/WebViewFlow.jsx

// src/pages/WebViewFlow.jsx

import React, { useState, useEffect, useMemo } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

import Campaign from './Campaign';
import Register from './Register';
import Offer from './Offer';

const WebViewFlow = ({ isWebView }) => {
    const [user, setUser] = useState(null);
    const [isReadyToProceed, setIsReadyToProceed] = useState(false);
    
    // This state will hold the result from the Campaign page's Firestore check
    const [offerState, setOfferState] = useState({
        skipToOffer: false,
        discountCode: null,
        isRedeemed: false
    });

    // This is the data passed from native for the Register page, if needed.
    const prefilledData = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        return {
            serial: params.get('serialNumber') || '',
            name: params.get('name') || '',
            email: params.get('email') || '',
            phone: params.get('phone') || ''
        };
    }, []);

    useEffect(() => {
        // This listener is still needed to get the authenticated user object
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    // This function is the callback for the Campaign page's button
    const handleContinue = (result) => {
        if (result.skipToOffer) {
            setOfferState({
                skipToOffer: true,
                discountCode: result.discountCode,
                isRedeemed: result.isRedeemed
            });
        }
        // This flag tells the component to move on from the Campaign page
        setIsReadyToProceed(true);
    };

    // --- RENDER LOGIC ---

    // If we have an authenticated user AND the user has clicked "Continue"...
    if (user && isReadyToProceed) {
        // ...then we check if we should skip to the Offer page.
        if (offerState.skipToOffer) {
            return (
                <Offer
                    user={user}
                    isLoggedIn={!!user}
                    discountCode={offerState.discountCode}
                    isWebView={isWebView}
                    isRedeemed={offerState.isRedeemed}
                />
            );
        }
        // Otherwise, the user needs to register.
        return (
            <Register
                // We need a way to get the discount code from Register to show Offer.
                // This requires passing the result up, which means we need MainAppFlow.
                // Let's re-introduce a simplified MainAppFlow for this.
                onRegistrationSuccess={(code) => {
                    setOfferState({ skipToOffer: true, discountCode: code, isRedeemed: false });
                }}
                isLoggedIn={!!user}
                prefilledData={prefilledData}
                isWebView={isWebView}
            />
        );
    }

    // If the user hasn't clicked "Continue" yet, show the Campaign page.
    // This is the initial view for the WebViewFlow.
    return <Campaign onContinue={handleContinue} />;
};

export default WebViewFlow;