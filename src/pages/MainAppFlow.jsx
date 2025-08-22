// // src/pages/MainAppFlow.jsx

// import React, { useState } from 'react';
// import Register from './Register';
// import Offer from './Offer';

// const MainAppFlow = ({ user }) => {
//     const [discountCode, setDiscountCode] = useState(null);

//     // Get prefilled data from URL for the web view flow
//     const urlParams = new URLSearchParams(window.location.search);
//     const prefilledData = {
//         serial: urlParams.get('serialNumber') || '',
//         name: urlParams.get('name') || '',
//         email: urlParams.get('email') || '',
//         phone: urlParams.get('phone') || ''
//     };
//     const isWebView = urlParams.get('source') === 'webview';

//     const handleRegistrationSuccess = (code) => {
//         setDiscountCode(code);
//     };

//     if (!discountCode) {
//         return (
//             <Register
//                 onRegistrationSuccess={handleRegistrationSuccess}
//                 isLoggedIn={!!user}
//                 prefilledData={prefilledData}
//                 isWebView={isWebView}
//             />
//         );
//     }

//     return (
//         <Offer
//             user={user}
//             isLoggedIn={!!user}
//             discountCode={discountCode}
//             isWebView={isWebView}
//         />
//     );
// };

// export default MainAppFlow;

// src/pages/MainAppFlow.jsx

import React, { useState } from 'react';
import Register from './Register';
import Offer from './Offer';

// This component now only handles the browser-based registration flow.
const MainAppFlow = ({ user, prefilledData, isWebView }) => {
    const [discountCode, setDiscountCode] = useState(null);

    const handleRegistrationSuccess = (code) => {
        setDiscountCode(code);
    };

    // If a discount code has not yet been generated, show the Register page.
    if (!discountCode) {
        return (
            <Register
                onRegistrationSuccess={handleRegistrationSuccess}
                isLoggedIn={!!user}
                // Pass down the (likely empty) prefilledData for consistency.
                prefilledData={prefilledData}
                isWebView={isWebView}
            />
        );
    }

    // Once a discount code is generated, show the Offer page.
    return (
        <Offer
            user={user}
            isLoggedIn={!!user}
            discountCode={discountCode}
            isWebView={isWebView}
            isRedeemed={false} // A newly generated code is never redeemed.
        />
    );
};

export default MainAppFlow;