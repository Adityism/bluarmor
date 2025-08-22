import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push } from 'firebase/database';
import './common.css';
import Layout from '../components/Layout';
import CustomPhoneInput from '../components/PhoneInput';

// Initialize Firebase
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_DATABASEURL,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// API endpoint for discount generation
const API_ENDPOINT = 'https://discount-generator-no-shopify-833058361660.asia-south1.run.app';

const Register = ({ onRegistrationSuccess, isLoggedIn, isWebView }) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [serialNumber, setSerialNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const { executeRecaptcha } = useGoogleReCaptcha();
    const navigate = useNavigate();

    const callDiscountAPI = async (submissionData) => {
        try {
            console.log('Making API call to:', API_ENDPOINT);
            console.log('Payload:', {
                fullName: submissionData.fullName,
                email: submissionData.email,
                phoneNumber: submissionData.phoneNumber,
                serialNumber: submissionData.serialNumber,
                timestamp: submissionData.timestamp
            });

            // Test if the endpoint is reachable first
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                mode: 'cors', // Explicitly set CORS mode
                body: JSON.stringify({
                    fullName: submissionData.fullName,
                    email: submissionData.email,
                    phoneNumber: submissionData.phoneNumber,
                    serialNumber: submissionData.serialNumber,
                    timestamp: submissionData.timestamp
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);
            
            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);
            console.log('Response type:', response.type);

            if (!response.ok) {
                const errorText = await response.text();
                console.log('Error response text:', errorText);
                
                let errorData = {};
                try {
                    errorData = JSON.parse(errorText);
                } catch (e) {
                    console.log('Response is not JSON, raw text:', errorText);
                }
                
                throw new Error(errorData.error || errorData.message || `API call failed with status: ${response.status} - ${errorText}`);
            }

            const result = await response.json();
            console.log('API Response:', result);
            return result;
        } catch (error) {
            console.error('API call error details:', {
                name: error.name,
                message: error.message,
                stack: error.stack
            });
            
            if (error.name === 'AbortError') {
                throw new Error('Request timed out. Please try again.');
            } else if (error.name === 'TypeError' && (error.message.includes('fetch') || error.message.includes('Failed to fetch'))) {
                throw new Error('CORS or Network error: Unable to connect to the API. This might be a CORS issue or the API is not accessible from localhost.');
            } else if (error.message.includes('CORS')) {
                throw new Error('CORS error: The API endpoint is blocking requests from this domain.');
            }
            throw error;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/completed');
    };

    return (
        <Layout isLoggedIn={isLoggedIn} isWebView={isWebView}>
            <h2>Enter your details</h2>
            <p>Fill in the details to validate your current device.</p>
            <br/>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Full name" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <CustomPhoneInput 
                    value={phone}
                    onChange={setPhone}
                    required
                />
                <span>* WhatsApp preferred</span>
                <input 
                    type="text" 
                    placeholder="C30 serial number" 
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    required
                />
                
                {error && <p style={{ color: '#ff8a8a', textAlign: 'center' }}>{error}</p>}
                
                <button type="submit" className="register-button" disabled={isLoading}>
                    {isLoading ? 'Validating...' : 'Submit Your Details'}
                </button>
            </form>
            <p className="recaptcha-notice">
                This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.
            </p>
        </Layout>
    );
};

export default Register;