// // src/pages/Campaign.jsx

// import React, { useState, useEffect } from 'react';
// import { signInWithCustomToken } from "firebase/auth";
// import { auth } from '../firebase';
// import Layout from '../components/Layout';
// import './common.css';

// // Helper function to log messages to the Xcode console for debugging.
// const logToNative = (message) => {
//     console.log(message); // Also log for browser debugging.
//     if (window.webkit?.messageHandlers?.nativeAppBridge) {
//         window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "log", message: message });
//     }
// };

// const Campaign = ({ onContinue }) => {
//     // Manages the state of the button to provide user feedback.
//     const [status, setStatus] = useState('generatingToken'); // 'generatingToken', 'authenticating', 'success', 'error'

//     useEffect(() => {
//         logToNative("Campaign page mounted. Setting up listener.");

//         // 1. Define the function for the native app to call once the token is ready.
//         window.authenticateWithToken = (token) => {
//             logToNative("authenticateWithToken function CALLED by native.");
//             // Update the UI to show we are now verifying the token.
//             setStatus('authenticating'); 
            
//             signInWithCustomToken(auth, token)
//                 .then(() => {
//                     logToNative("signInWithCustomToken SUCCESS.");
//                     setStatus('success');
//                 })
//                 .catch((error) => {
//                     logToNative(`signInWithCustomToken FAILED. Code: ${error.code}, Message: ${error.message}`);
//                     setStatus('error');
//                 });
//         };

//         // 2. Robustly poll for the native bridge and signal readiness when found.
//         let attempts = 0;
//         const signalWhenReady = () => {
//             if (window.webkit?.messageHandlers?.nativeAppBridge) {
//                 logToNative("Bridge found. Signaling 'webViewReady' to native.");
//                 window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "webViewReady" });
//             } else if (attempts < 50) {
//                 attempts++;
//                 setTimeout(signalWhenReady, 100);
//             } else {
//                 logToNative("CRITICAL ERROR: Could not find native bridge.");
//             }
//         };
        
//         signalWhenReady();

//         // Cleanup function to remove the global function when the component unmounts.
//         return () => { delete window.authenticateWithToken; };
//     }, []);

//     // Determines the button text based on the current status.
//     const getButtonText = () => {
//         switch (status) {
//             case 'generatingToken': return "Please Wait...";
//             case 'authenticating': return "Authenticating...";
//             case 'success': return "Continue";
//             case 'error': return "Failed";
//             default: return "Loading...";
//         }
//     };

//     return (
//         <Layout>
//             <h2 className="hero-title">You Ride<br />We Reward</h2>
//             <p>Sign in to register your BluArmor device and unlock ₹7,000 off the next-gen upgrade.</p>
//             <br /><br />
//             <button
//                 disabled={status !== 'success'}
//                 onClick={onContinue}
//                 className="redeem-button"
//             >
//                 {getButtonText()}
//             </button>
//         </Layout>
//     );
// };

// export default Campaign;

// Above it is working code


// src/pages/Campaign.jsx

// import React, { useState, useEffect } from 'react';
// import { signInWithCustomToken } from "firebase/auth";
// import { auth } from '../firebase';
// import Layout from '../components/Layout'; // Assuming the safe version of Layout/CSS is in use
// import './common.css';

// // --- UPDATED HELPER FUNCTION ---
// // This function now knows how to talk to both iOS and Android.
// const logToNative = (message) => {
//     console.log(message);
    
//     if (window.webkit?.messageHandlers?.nativeAppBridge) {
//         // iOS Bridge
//         window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "log", message: message });
//     } else if (window.AndroidBridge) {
//         // Android Bridge
//         // Android's bridge often handles simple strings better, so we stringify the JSON.
//         window.AndroidBridge.postMessage(JSON.stringify({ command: "log", message: message }));
//     }
// };

// const Campaign = ({ onContinue }) => {
//     const [status, setStatus] = useState('generatingToken');

//     useEffect(() => {
//         logToNative("Campaign page mounted. Setting up listener.");

//         window.authenticateWithToken = (token) => {
//             logToNative("authenticateWithToken function CALLED.");
//             setStatus('authenticating');
            
//             signInWithCustomToken(auth, token)
//                 .then(() => {
//                     logToNative("signInWithCustomToken SUCCESS.");
//                     setStatus('success');
//                 })
//                 .catch((error) => {
//                     logToNative(`signInWithCustomToken FAILED. Code: ${error.code}, Message: ${error.message}`);
//                     setStatus('error');
//                 });
//         };

//         // --- UPDATED POLLING MECHANISM ---
//         // This function now also knows how to talk to both iOS and Android.
//         let attempts = 0;
//         const signalWhenReady = () => {
//             if (window.webkit?.messageHandlers?.nativeAppBridge) {
//                 // It's iOS! Signal readiness.
//                 logToNative("iOS Bridge found. Signaling 'webViewReady' to native.");
//                 window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "webViewReady" });
//             } else if (window.AndroidBridge) {
//                 // It's Android! Signal readiness.
//                 logToNative("Android Bridge found. Signaling 'webViewReady' to native.");
//                 window.AndroidBridge.postMessage(JSON.stringify({ command: "webViewReady" }));
//             }
//             else if (attempts < 50) {
//                 // No bridge found yet, try again.
//                 attempts++;
//                 setTimeout(signalWhenReady, 100);
//             } else {
//                 logToNative("CRITICAL ERROR: Could not find native bridge on any platform.");
//             }
//         };
        
//         signalWhenReady();

//         return () => { delete window.authenticateWithToken; };
//     }, []);

//     const getButtonText = () => {
//         switch (status) {
//             case 'generatingToken': return "Please Wait...";
//             case 'authenticating': return "Authenticating...";
//             case 'success': return "Ready To Upgrade";
//             case 'error': return "Failed";
//             default: return "Loading...";
//         }
//     };

//     return (
//         <Layout>
//             <h2 className="hero-title">C50 Series<br />Upgrade Offer</h2>
//             <p>Get ₹7000 OFF when you upgrade from your C30!</p>
//             <br /><br />
//             <p>It's quick. It's easy. It's totally worth it. Just enter your C30 device ID, grab your exclusive code, and use it to upgrade to any C50 Series Intercom* -- at a great discount!</p>
//             <br/>
//             <p>Terms
//                 One code per C30 serial number.
//                 Code valid for one-time use only.
//                 Offer valid: Aug 15 2025 -- Sept 1 2025.
//             </p>
//             <button
//                 disabled={status !== 'success'}
//                 onClick={onContinue}
//                 className="redeem-button"
//             >
//                 {getButtonText()}
//             </button>
//         </Layout>
//     );
// };

// export default Campaign;

// src/pages/Campaign.jsx

// src/pages/Campaign.jsx

import React, { useState, useEffect } from 'react';
import { signInWithCustomToken } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from '../firebase';
import Layout from '../components/Layout';
import './common.css';

const logToNative = (message) => {
    console.log(message);
    if (window.webkit?.messageHandlers?.nativeAppBridge) {
        window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "log", message: message });
    } else if (window.AndroidBridge) {
        window.AndroidBridge.postMessage(JSON.stringify({ command: "log", message: message }));
    }
};

const Campaign = ({ onContinue }) => {
    const [status, setStatus] = useState('generatingToken');
    // This single state will hold the result of our Firestore check.
    const [flowResult, setFlowResult] = useState({ skipToOffer: false, discountCode: null, isRedeemed: false });

    useEffect(() => {
        logToNative("Campaign page mounted. Setting up listener.");

        window.authenticateWithToken = (token) => {
            logToNative("authenticateWithToken function CALLED.");
            setStatus('authenticating');
            
            signInWithCustomToken(auth, token)
                .then(async () => {
                    logToNative("signInWithCustomToken SUCCESS. Checking Firestore...");
                    const params = new URLSearchParams(window.location.search);
                    const serialNumber = params.get('serialNumber');

                    if (!serialNumber) {
                        logToNative("No serial number in URL. Ready for registration.");
                        setStatus('success');
                        return;
                    }

                    try {
                        const deviceRef = doc(db, "serial_discounts", serialNumber);
                        const deviceSnap = await getDoc(deviceRef);

                        if (deviceSnap.exists()) {
                            const deviceData = deviceSnap.data();
                            logToNative(`Firestore doc found. Status: ${deviceData.status}`);
                            
                            if (deviceData.status === 'ACTIVE' && deviceData.shopify_discount_code) {
                                setFlowResult({ skipToOffer: true, discountCode: deviceData.shopify_discount_code, isRedeemed: false });
                            } else if (deviceData.status === 'REDEEMED' && deviceData.shopify_discount_code) {
                                setFlowResult({ skipToOffer: true, discountCode: deviceData.shopify_discount_code, isRedeemed: true });
                            }
                        }
                        
                        logToNative("Firestore check complete. Ready for user action.");
                        setStatus('success');

                    } catch (error) {
                        logToNative(`Firestore error: ${error.message}.`);
                        setStatus('success'); // Still allow user to proceed
                    }
                })
                .catch((error) => {
                    logToNative(`signInWithCustomToken FAILED. Code: ${error.code}, Message: ${error.message}`);
                    setStatus('error');
                });
        };
        
        let attempts = 0;
        const signalWhenReady = () => {
            if (window.webkit?.messageHandlers?.nativeAppBridge) {
                logToNative("iOS Bridge found. Signaling 'webViewReady' to native.");
                window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "webViewReady" });
            } else if (window.AndroidBridge) {
                logToNative("Android Bridge found. Signaling 'webViewReady' to native.");
                window.AndroidBridge.postMessage(JSON.stringify({ command: "webViewReady" }));
            }
            else if (attempts < 50) {
                attempts++;
                setTimeout(signalWhenReady, 100);
            } else {
                logToNative("CRITICAL ERROR: Could not find native bridge on any platform.");
            }
        };
        signalWhenReady();
        return () => { delete window.authenticateWithToken; };
    }, []);

    const getButtonText = () => {
        switch (status) {
            case 'generatingToken': return "Please Wait...";
            case 'authenticating': return "Authenticating...";
            case 'success': return "Ready To Upgrade";
            case 'error': return "Failed";
            default: return "Loading...";
        }
    };
    const handleContinueClick = () => {
        // When the user clicks, we pass the stored result to the parent.
        if (status === 'success') {
            onContinue(flowResult);
        }
    };

    return (
        <Layout>
            {/* This div will hold all the top-aligned content */}
            <div className="campaign-content-top">
                <h2 className="hero-title">C50 Series<br />Upgrade Offer</h2>
                <p>Get <strong>₹7000 OFF</strong> when you upgrade from your C30!</p>
                
                <p>It's quick. It's easy. It's totally worth it. Just enter your C30 device ID, grab your exclusive code, and use it to upgrade to any C50 Series Intercom* -- at a great discount!</p>
                
                <h3 className="terms-title">Terms</h3>
                <ul className="terms-list">
                    <li>One code per C30 serial number.</li>
                    <li>Code valid for one-time use only.</li>
                    <li>Offer valid: Aug 15 2025 -- Sept 1 2025.</li>
                    <br/>
                    <li>*By continuing you agree to all the above terms.</li>
                </ul>
            </div>

            {/* The button is now a sibling, allowing flexbox to position it at the bottom */}
            <button
                disabled={status !== 'success'}
                onClick={handleContinueClick}
                className="campaign-continue-button"
            >
                {getButtonText()}
            </button>
        </Layout>
    );
};

export default Campaign;