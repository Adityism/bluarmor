// import React, { useMemo } from 'react';
// import BrowserFlow from './pages/BrowserFlow';
// import WebViewFlow from './pages/WebViewFlow';

// function App() {
//     const flowType = useMemo(() => {
//         const params = new URLSearchParams(window.location.search);
//         return params.get('source') === 'webview' ? 'webview' : 'browser';
//     }, []);

//     if (flowType === 'webview') {
//         return <WebViewFlow />;
//     } else {
//         return <BrowserFlow />;
//     }
// }

// export default App;


// src/App.jsx

// import React, { useMemo, useState } from 'react';

// // --- Page Imports for Production Flows ---
// import BrowserFlow from './pages/BrowserFlow';
// import WebViewFlow from './pages/WebViewFlow';

// // --- Page Imports for Debugging ONLY ---
// // These imports will be "tree-shaken" and removed from the production build
// // because they are only used inside the `if (import.meta.env.DEV)` block.
// import Register from './pages/Register';
// import Offer from './pages/Offer';
// import Campaign from './pages/Campaign';
// import SocialSignIn from './pages/SocialSignIn';
// import PhoneInput from './components/PhoneInput';

// // --- Debugging Logic (will be removed from production build) ---

// // A helper component to wrap our debug pages with mock data so they don't crash.
// const DebugPageWrapper = ({ children }) => {
//     // These are default mock props. The components will render with this fake data.
//     const [debugPhoneValue, setDebugPhoneValue] = useState('');

//     const mockUser = { email: "debugger@example.com", uid: "123" };
//     const mockDiscountCode = "DEBUG123";
//     const mockPrefilledData = {
//         serial: "DEBUG-SN",
//         name: "Debug User",
//         email: "debugger@example.com",
//         phone: "9113227654" // Provide a valid E.164 format for PhoneInput
//     };

//     const mockProps = {
//     user: mockUser,
//     isLoggedIn: true,
//     isWebView: true,
//     discountCode: mockDiscountCode,
//     prefilledData: mockPrefilledData,
//     onContinue: () => console.log("Debug: 'onContinue' clicked"),
//     onRegistrationSuccess: () => console.log("Debug: 'onRegistrationSuccess' clicked"),
    
//     // Props specifically for testing PhoneInput
// 	value: debugPhoneValue,
// 	onChange: (newValue) => {
//         console.log("Debug PhoneInput onChange:", newValue);
//         setDebugPhoneValue(newValue);
//     	}
//     };

//     // This clones the page component (e.g., <Offer />) and injects the mock props into it.
//     // return React.cloneElement(children, {
//     //     user: mockUser,
//     //     isLoggedIn: true,
//     //     isWebView: true,
//     //     discountCode: mockDiscountCode,
//     //     prefilledData: mockPrefilledData,
//     //     onContinue: () => console.log("Debug: 'onContinue' clicked"),
//     //     onRegistrationSuccess: () => console.log("Debug: 'onRegistrationSuccess' clicked")
//     // });
// 	return React.cloneElement(children, mockProps);
// };

// // A simple map of URL names to the components they should render.
// const debugRoutes = {
//     Register: <Register />,
//     Offer: <Offer />,
//     Campaign: <Campaign />,
//     SocialSignIn: <SocialSignIn />,
//     PhoneInput: <PhoneInput />,
// };


// // --- Main App Component ---

// function App() {
//     // `useMemo` ensures this logic runs only once when the component first renders.
//     const appFlow = useMemo(() => {
//         const params = new URLSearchParams(window.location.search);
        
//         // --- SAFEGUARD FOR DEBUG MODE ---
//         // This `if` block is the key. `import.meta.env.DEV` is a special Vite variable
//         // that is `true` only when running `npm run dev`.
//         if (import.meta.env.DEV) {
//             const debugPageName = params.get('debug');
//             if (debugPageName && debugRoutes[debugPageName]) {
//                 console.log(`--- DEV MODE: Rendering debug page: ${debugPageName} ---`);
//                 return { type: 'debug', page: debugRoutes[debugPageName] };
//             }
//         }
        
//         // --- UNCHANGED PRODUCTION LOGIC ---
//         // If we are not in dev mode, or if the `?debug=` flag is not present,
//         // the code proceeds with the original logic exactly as before.
//         const isWebView = params.get('source') === 'webview';
//         const prefilledData = {
//             serial: params.get('serialNumber') || '',
//             name: params.get('name') || '',
//             email: params.get('email') || '',
//             phone: params.get('phone') || ''
//         };
        
//         return { 
//             type: isWebView ? 'webview' : 'browser',
//             prefilledData: prefilledData,
//             isWebView: isWebView
//         };
//     }, []);

//     // --- RENDER LOGIC ---
//     // This switch handles all possible cases. The 'debug' case is only
//     // reachable in a development build.
//     switch (appFlow.type) {
//         case 'debug':
//             return <DebugPageWrapper>{appFlow.page}</DebugPageWrapper>;
        
//         case 'webview':
//             return <WebViewFlow prefilledData={appFlow.prefilledData} isWebView={appFlow.isWebView} />;
            
//         case 'browser':
//         default:
//             return <BrowserFlow prefilledData={appFlow.prefilledData} isWebView={appFlow.isWebView} />;
//     }
// }

// export default App;

// src/App.jsx

// import React, { Suspense, lazy, useMemo } from 'react';
// import Loading from './components/Loading';

// // --- LAZILY IMPORT ALL MAJOR APP SECTIONS ---
// // Each of these will be a separate JavaScript "chunk".
// const BrowserFlow = lazy(() => import('./pages/BrowserFlow'));
// const WebViewFlow = lazy(() => import('./pages/WebViewFlow'));
// const DebugRouter = lazy(() => import('./DebugRouter'));

// function App() {
//     // This logic determines which major chunk of the app to load.
//     const appFlow = useMemo(() => {
//         const params = new URLSearchParams(window.location.search);
        
//         // Check for debug mode first (but only in development).
//         if (import.meta.env.DEV) {
//             const debugPageName = params.get('debug');
//             if (debugPageName) {
//                 return { type: 'debug', pageName: debugPageName };
//             }
//         }
        
//         // The standard production logic.
//         const isWebView = params.get('source') === 'webview';
//         const prefilledData = {
//             serial: params.get('serialNumber') || '',
//             name: params.get('name') || '',
//             email: params.get('email') || '',
//             phone: params.get('phone') || ''
//         };
        
//         return { 
//             type: isWebView ? 'webview' : 'browser',
//             prefilledData: prefilledData,
//             isWebView: isWebView
//         };
//     }, []);

//     // The switch now renders the correct lazy-loaded component.
//     // The Suspense wrapper provides a fallback UI while the necessary
//     // JavaScript chunk is downloaded from the server.
//     return (
//         <Suspense fallback={<Loading />}>
//             {(() => {
//                 switch (appFlow.type) {
//                     case 'debug':
//                         return <DebugRouter pageName={appFlow.pageName} />;
//                     case 'webview':
//                         return <WebViewFlow prefilledData={appFlow.prefilledData} isWebView={appFlow.isWebView} />;
//                     case 'browser':
//                     default:
//                         return <BrowserFlow prefilledData={appFlow.prefilledData} isWebView={appFlow.isWebView} />;
//                 }
//             })()}
//         </Suspense>
//     );
// }

// export default App;

// src/App.jsx

import React, { Suspense, lazy, useMemo } from 'react';
import Loading from './components/Loading';

// --- LAZILY IMPORT ALL MAJOR APP SECTIONS ---
const BrowserFlow = lazy(() => import('./pages/BrowserFlow'));
const WebViewFlow = lazy(() => import('./pages/WebViewFlow'));

function App() {
    // This logic determines which major chunk of the app to load.
    const appFlow = useMemo(() => {
        const params = new URLSearchParams(window.location.search);
        
        // The standard production logic.
        const isWebView = params.get('source') === 'webview';
        
        return { 
            type: isWebView ? 'webview' : 'browser',
            isWebView: isWebView
        };
    }, []);

    // The switch now renders the correct lazy-loaded component.
    return (
        <Suspense fallback={<Loading />}>
            {(() => {
                switch (appFlow.type) {
                    case 'webview':
                        return <WebViewFlow isWebView={appFlow.isWebView} />;
                    case 'browser':
                    default:
                        return <BrowserFlow isWebView={appFlow.isWebView} />;
                }
            })()}
        </Suspense>
    );
}

export default App;
