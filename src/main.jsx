// // src/main.jsx

// import React from 'react';
// import ReactDOM from 'react-dom/client';

// // 1. Import the necessary components from react-router-dom
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
// import App from './App.jsx';
// import CampaignAdmin from './pages/admin/CampaignAdmin.jsx'; // 2. Import your new admin page
// import './index.css';

// // Get your v3 Site Key from the environment variables
// const recaptchaV3SiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

// // Find the root element to render the app into
// const rootElement = document.getElementById('root');

// // Render the application
// ReactDOM.createRoot(rootElement).render(
//   <React.StrictMode>
//     {/* 3. The BrowserRouter is the top-level component that enables routing */}
//     <BrowserRouter>
//       {/* 4. The ReCaptchaProvider should be inside the router, wrapping the routes */}
//       <GoogleReCaptchaProvider reCaptchaKey={recaptchaV3SiteKey}>
//         {/* 5. The <Routes> component manages which route to render */}
//         <Routes>
//           {/* 
//             Route 1: The secret admin panel.
//             When the URL path exactly matches "/appling/...", it will render ONLY the CampaignAdmin component.
//           */}
//           <Route 
//             path="/appling/bf4d8c58-f7cc-448f-88b3-fc2a2940fcd0" 
//             element={<CampaignAdmin />} 
//           />
          
//           {/* 
//             Route 2: The main application.
//             The path="*" is a wildcard that matches EVERYTHING else.
//             This ensures that your original app flow (/, /?source=webview, etc.)
//             is handled by the App.jsx component.
//           */}
//           <Route path="*" element={<App />} />
//         </Routes>
//       </GoogleReCaptchaProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );

// src/main.jsx

// src/main.jsx

import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import './index.css';
import Loading from './components/Loading';

// --- LAZILY IMPORT THE TOP-LEVEL ROUTES ---
const App = lazy(() => import('./App.jsx'));
const CampaignAdmin = lazy(() => import('./pages/admin/CampaignAdmin.jsx'));
const Completed = lazy(() => import('./pages/Completed.jsx'));

const recaptchaV3SiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
const rootElement = document.getElementById('root');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <GoogleReCaptchaProvider reCaptchaKey={recaptchaV3SiteKey}>
        {/* Top-level Suspense for the main app vs. the admin panel */}
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route 
              path="/appling/bf4d8c58-f7cc-448f-88b3-fc2a2940fcd0" 
              element={<CampaignAdmin />} 
            />
            <Route path="/completed" element={<Completed />} />
            <Route path="*" element={<App />} />
          </Routes>
        </Suspense>
      </GoogleReCaptchaProvider>
    </BrowserRouter>
  </React.StrictMode>
);
