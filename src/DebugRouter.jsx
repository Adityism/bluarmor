// src/DebugRouter.jsx

import React, { lazy, Suspense } from 'react';

// Lazily import all the pages that can be debugged
const Register = lazy(() => import('./pages/Register'));
const Offer = lazy(() => import('./pages/Offer'));
const Campaign = lazy(() => import('./pages/Campaign'));
const SocialSignIn = lazy(() => import('./pages/SocialSignIn'));
const PhoneInput = lazy(() => import('./components/PhoneInput'));

// The map of debug names to the component we want to render
const debugRoutes = {
    Register: <Register />,
    OfferDetails: <Offer />,
    Campaign: <Campaign />,
    SocialSignIn: <SocialSignIn />,
    PhoneInput: <PhoneInput />,
};

// The wrapper that provides mock data (unchanged)
const DebugPageWrapper = ({ children }) => {
    const [debugPhoneValue, setDebugPhoneValue] = React.useState('');
    const mockUser = { email: "debugger@example.com", uid: "123" };
    const mockDiscountCode = "DEBUG123";
    const mockPrefilledData = {
        serial: "DEBUG-SN",
        name: "Debug User",
        email: "debugger@example.com",
        phone: "+1234567890"
    };
    
    const mockProps = {
        user: mockUser,
        isLoggedIn: true,
        isWebView: true,
        discountCode: mockDiscountCode,
        prefilledData: mockPrefilledData,
        onContinue: () => console.log("Debug: 'onContinue' clicked"),
        onRegistrationSuccess: () => console.log("Debug: 'onRegistrationSuccess' clicked"),
        value: debugPhoneValue,
        onChange: (newValue) => {
            console.log("Debug PhoneInput onChange:", newValue);
            setDebugPhoneValue(newValue);
        }
    };

    return React.cloneElement(children, mockProps);
};

// The main component for this file
const DebugRouter = ({ pageName }) => {
    const PageComponent = debugRoutes[pageName];

    if (!PageComponent) {
        return <div>Debug page "{pageName}" not found.</div>;
    }

    // Each debugged page needs its own Suspense boundary because it's lazy-loaded
    return (
        <Suspense fallback={<div>Loading Component...</div>}>
            <DebugPageWrapper>{PageComponent}</DebugPageWrapper>
        </Suspense>
    );
};

export default DebugRouter;