// // src/pages/Offer.jsx

// import React, { useState } from 'react';
// import Layout from '../components/Layout';
// import './common.css';
// import copyIcon from '../assets/copy.png';

// const Offer = ({ user, isLoggedIn, discountCode, isWebView }) => {
//     const [isCopied, setIsCopied] = useState(false);

//     const handleCopyToClipboard = async () => {
//         if (!discountCode || isCopied) return;

//         try {
//             await navigator.clipboard.writeText(discountCode);
//             setIsCopied(true);
//             setTimeout(() => {
//                 setIsCopied(false);
//             }, 2000);
//         } catch (error) {
//             console.error('Failed to copy text: ', error);
//         }
//     };

//     const handleRedeemClick = () => {
//         // 1. Get Shopify configuration from environment variables.
//         const shopifyBaseUrl = import.meta.env.VITE_SHOPIFY_BASE_URL;
//         const variantId = import.meta.env.VITE_SHOPIFY_VARIANT_ID;
        
//         // 2. Build the dynamic Shopify URL with discount and pre-filled email.
//         // const dynamicUrl = `${shopifyBaseUrl}/${variantId}:1?discount=${discountCode}&checkout[email]=${encodeURIComponent(user.email)}`;
//         const redeemUrl = import.meta.env.VITE_REDEEM_URL;

//         // logToNative(`Redeem clicked. Final URL: ${dynamicUrl}`);

//         logToNative(`Redeem clicked. Final URL: ${redeemUrl}`);

//         if (isWebView && window.webkit?.messageHandlers?.nativeAppBridge) {
//             // --- THIS IS THE KEY CHANGE ---
//             // Send the "userDidRedeem" command. This is the definitive signal.
//             // We still include the URL in the message so the native side can open it.
//             window.webkit.messageHandlers.nativeAppBridge.postMessage({
//                 command: "userDidRedeem"
//             })


//             window.webkit.messageHandlers.nativeAppBridge.postMessage({
//                 command: "openExternalLink",
//                 url: redeemUrl
//             });
//         } else {
//             // Fallback for standard browsers remains the same.
//             window.open(redeemUrl, '_blank');
//         }
//     };
    
//     // Helper function to log messages to the Xcode console for debugging.
//     const logToNative = (message) => {
//         console.log(message); // Also log for browser debugging.
//         if (window.webkit?.messageHandlers?.nativeAppBridge) {
//             window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "log", message: message });
//         }
//     };

//     return (
//         <Layout isLoggedIn={isLoggedIn} isWebView={isWebView}>
//             <h2 className="offer-title">You've Unlocked the Offer!</h2>
//             <br />
//             <div className="discount-card">
//                 <span className="discount-label">DISCOUNT</span>
//                 <div className="discount-code-container">
//                     <p className="discount-code-text">Discount Code</p>
//                     <div className="code-and-copy-wrapper">
//                         <h3 
//                         className="discount-code"
//                         onClick={handleCopyToClipboard}>
//                           {discountCode}
//                           </h3>
//                         <img
//                             src={copyIcon}
//                             alt="Copy code"
//                             className="copy-icon"
//                             onClick={handleCopyToClipboard}
//                         />
//                     </div>
//                     {isCopied && <p className="copy-feedback">Copied!</p>}
//                     <p className="redeem-info">This is a one time redeemable code</p>
//                 </div>
//             </div>
//             <br/>
//             <button 
//                 onClick={handleRedeemClick}
//                 className="redeem-button"
//             >
//                 Redeem Now
//             </button>
//         </Layout>
//     );
// };

// export default Offer;

// src/pages/Offer.jsx

import React, { useState } from 'react';
import Layout from '../components/Layout';
import './common.css';
import copyIcon from '../assets/copy.png';

const Offer = ({ user, isLoggedIn, discountCode, isWebView, isRedeemed = false }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopyToClipboard = async () => {
        if (!discountCode || isCopied) return;
        try {
            await navigator.clipboard.writeText(discountCode);
            setIsCopied(true);
            setTimeout(() => { setIsCopied(false); }, 2000);
        } catch (error) {
            console.error('Failed to copy text: ', error);
        }
    };

    const handleRedeemClick = () => {
        // Use a static URL for now, but dynamic logic can be swapped in later.
        // const redeemUrl = import.meta.env.VITE_REDEEM_URL_C50PLUS;
        if (isRedeemed) return;

        const storeUrl = import.meta.env.VITE_REDEEM_URL_CART;
        const variantId = import.meta.env.VITE_SHOPIFY_VARIANT_ID_C50PLUS;
        // const discountCode2 = "ZFTD8AKZSNNW";

        const redirectPath = "/pages/upgradeprog";
        const upgradeUrl = import.meta.env.VITE_SHOPIFY_UPGRADE_URL;

        // const redeemUrl = `${storeUrl}/${variantId}:1?discount=${discountCode}`;
        const redeemUrl = `${upgradeUrl}/discount/${discountCode}?redirect=${redirectPath}`;
        // const redeemUrl = 'https://thebluarmor.com/cart/41968112500841:1?discount=ZFTD8AKZSNNW';

        logToNative(`Redeem clicked. Sending user directly to checkout: ${redeemUrl}`);

        if (isWebView) {
            // --- NATIVE WEBVIEW FLOW ---
            if (window.webkit?.messageHandlers?.nativeAppBridge) {
                // It's iOS. Send the two distinct messages.
                window.webkit.messageHandlers.nativeAppBridge.postMessage({
                    command: "userDidRedeem"
                });
                window.webkit.messageHandlers.nativeAppBridge.postMessage({
                    command: "openExternalLink",
                    url: redeemUrl
                });
            } else if (window.AndroidBridge) {
                window.AndroidBridge.postMessage(JSON.stringify({
                    command: "userDidRedeem"
                }));
                window.AndroidBridge.postMessage(JSON.stringify({
                    command: "openExternalLink",
                    url: redeemUrl
                }));
            }
        } else {
            window.open(redeemUrl, '_blank');
        }
    };
    
    // This helper function is now also platform-aware.
    const logToNative = (message) => {
        console.log(message);
        if (window.webkit?.messageHandlers?.nativeAppBridge) {
            // iOS
            window.webkit.messageHandlers.nativeAppBridge.postMessage({ command: "log", message: message });
        } else if (window.AndroidBridge) {
            // Android
            window.AndroidBridge.postMessage(JSON.stringify({ command: "log", message: message }));
        }
    };

    return (
        <Layout isLoggedIn={isLoggedIn} isWebView={isWebView}>
            <h2 className="offer-title">Congrats!</h2>
            <h2 className="offer-title">Discount code generated.</h2>
            <br />
            <div className="discount-card">
                <span className="discount-label">DISCOUNT</span>
                <div className="discount-code-container">
                    <p className="discount-code-text">Discount Code</p>
                    <div className="code-and-copy-wrapper">
                        <h3 
                            className="discount-code"
                            onClick={handleCopyToClipboard}
                        >
                          {discountCode}
                        </h3>
                        <img
                            src={copyIcon}
                            alt="Copy code"
                            className="copy-icon"
                            onClick={handleCopyToClipboard}
                        />
                    </div>
                    {isCopied && <p className="copy-feedback">Copied!</p>}
                    <p className="redeem-info">This is a one time redeemable code</p>
                </div>
            </div>
            <br/>
            <button 
                onClick={handleRedeemClick}
                className="redeem-button"
                disabled={isRedeemed}
            >
                {isRedeemed ? "Redeemed" : "Upgrade Now"}
            </button>
        </Layout>
    );
};

export default Offer;