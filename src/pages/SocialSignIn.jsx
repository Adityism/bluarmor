import React, { useState } from 'react';
import { 
    GoogleAuthProvider, 
    OAuthProvider, 
    signInWithRedirect, 
    signInWithPopup
} from "firebase/auth";
import { auth } from '../firebase';
import './common.css';
import Layout from '../components/Layout';

const SocialSignIn = () => {
    const [showTerms, setShowTerms] = useState(false);
    const [isSigningIn, setIsSigningIn] = useState(false);


    const handleGoogleSignIn = async () => {
        setIsSigningIn(true);
        const provider = new GoogleAuthProvider();
        try {
            if (import.meta.env.DEV) {
                await signInWithPopup(auth, provider);
            } else {
                await signInWithRedirect(auth, provider);
            }
        } catch (error) {
            console.error("Google sign-in failed:", error);
            setIsSigningIn(false); // Reset loading state on error
        }
    };

    const handleAppleSignIn = async () => {
        setIsSigningIn(true);
        const provider = new OAuthProvider('apple.com');
        try {
            if (import.meta.env.DEV) {
                await signInWithPopup(auth, provider);
            } else {
                await signInWithRedirect(auth, provider);
            }
        } catch (error) {
            console.error("Apple sign-in failed:", error);
            setIsSigningIn(false); // Reset loading state on error
        }
    };

    return (
        <Layout>
            <div className="auth-container">
                {/* Main Title - Made Bigger and Bolder */}
                <h1 className="main-title enhanced-title">
                    <strong>You Ride<br />We Reward</strong>
                </h1>

                {/* Subtitle */}
                <p className="subtitle-text">
                    We've come a long way—and it's all thanks to riders like <strong>you</strong>. 
                    To show our gratitude, we're giving you a <strong>flat ₹7000 OFF</strong> when you upgrade 
                    to the new <strong>C50 Series</strong> intercoms—crafted with your trust & feedback ❤️
                </p>

                {/* Offer Details */}
                <div className="offer-highlights">
                    <ul>
                        <li>₹7000 flat discount on C50 models (C50, C50 Pro, C50 Plus)</li>
                        <li>Valid from <strong>Aug 21 – Sept 1, 2025</strong> or until stocks last</li>
                        <li>You keep your C30 device even after upgrading</li>
                    </ul>
                </div>

                {/* How It Works Section */}
                <div className="how-it-works-section">
                    <h3 className="section-title">How it works — Simple 3-step process</h3>
                    <ol className="steps-list">
                        <li>Enter your C30 Device ID for validation</li>
                        <li>After validation, you will receive the discount code in 24 hours</li>
                        <li>Use your code to purchase a C50 series device of your choice</li>
                    </ol>
                </div>

                {/* Sign In Instructions - Removed first line, kept second */}
                <div className="signin-instructions">
                    <p>Sign in to unlock your discount.</p>
                </div>

                {/* Enhanced Social Sign-in Buttons */}
                <div className="social-buttons-container">
                    {isSigningIn ? (
                        <div className="loading-container">
                            <div className="loading-spinner"></div>
                            <p>Signing in...</p>
                        </div>
                    ) : (
                        <>
                            {/* Apple sign-in button removed */}
                            <button className="enhanced-social-btn google-btn" onClick={handleGoogleSignIn}>
                                <div className="btn-icon-wrapper">
                                    <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                    </svg>
                                </div>
                                <span>Continue with Google</span>
                            </button>
                        </>
                    )}
                </div>

                {/* Blue Text Terms & Conditions Button */}
                <button 
                    className="blue-terms-btn"
                    onClick={() => setShowTerms(true)}
                >
                    Terms & Conditions Apply
                </button>

                {/* Terms Modal Card */}
                {showTerms && (
                    <div className="terms-modal-overlay" onClick={() => setShowTerms(false)}>
                        <div className="terms-modal-card" onClick={(e) => e.stopPropagation()}>
                            <div className="terms-header">
                                <h3>Terms & Conditions</h3>
                                <button 
                                    className="close-btn"
                                    onClick={() => setShowTerms(false)}
                                >
                                    ×
                                </button>
                            </div>
                            <div className="terms-content">
                                <ul className="terms-list">
                                    <li>₹7000 flat discount on any C50 model (C50, C50 Pro, C50 Plus)</li>
                                    <li>Valid from Aug 21 — Sept 1, 2025 or until stocks last (whichever is earlier)</li>
                                    <li>You keep your C30 even after upgrading</li>
                                    <li>The coupon code is valid only till Sept 1, 2025 or till stocks last, whichever is earlier</li>
                                    <li>You can create only one discount code for one C30 device serial number</li>
                                    <li>This coupon code cannot be combined with any other offer/discount</li>
                                    <li>Redeemable only on the BluArmor website (www.thebluarmor.com)</li>
                                    <li>Aptener Mechatronics' decision will be final in all matters regarding this offer</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                /* Enhanced Title Styling */
                .enhanced-title {
                    font-size: 2.8rem !important;
                    font-weight: 900 !important;
                    line-height: 1.1 !important;
                    margin-bottom: 1.2rem !important;
                }

                /* Enhanced Social Buttons */
                .enhanced-social-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    width: 100%;
                    padding: 14px 20px;
                    border: 1.5px solid #e1e5e9;
                    border-radius: 12px;
                    background: #ffffff;
                    color: #1f2937;
                    font-size: 16px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
                    margin-bottom: 12px;
                }

                .enhanced-social-btn:hover {
                    border-color: #d1d5db;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    transform: translateY(-1px);
                }

                .enhanced-social-btn:active {
                    transform: translateY(0);
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
                }

                .apple-btn:hover {
                    background: #fafafa;
                }

                .google-btn:hover {
                    background: #fafafa;
                }

                .btn-icon-wrapper {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .social-icon {
                    flex-shrink: 0;
                }

                /* Blue Terms Button */
                .blue-terms-btn {
                    background: none;
                    border: none;
                    color: #2563eb;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    text-decoration: underline;
                    margin-top: 16px;
                    padding: 8px 0;
                    transition: color 0.2s ease;
                }

                .blue-terms-btn:hover {
                    color: #1d4ed8;
                }

                /* Terms Modal */
                .terms-modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.6);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    padding: 20px;
                }

                .terms-modal-card {
                    background: white;
                    border-radius: 16px;
                    max-width: 500px;
                    width: 100%;
                    max-height: 80vh;
                    overflow-y: auto;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
                }

                .terms-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 24px 24px 16px 24px;
                    border-bottom: 1px solid #e5e7eb;
                }

                .terms-header h3 {
                    margin: 0;
                    font-size: 20px;
                    font-weight: 600;
                    color: #1f2937;
                }

                .close-btn {
                    background: none;
                    border: none;
                    font-size: 24px;
                    color: #6b7280;
                    cursor: pointer;
                    padding: 4px;
                    border-radius: 6px;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s ease;
                }

                .close-btn:hover {
                    background: #f3f4f6;
                    color: #374151;
                }

                .terms-content {
                    padding: 20px 24px 24px 24px;
                }

                .terms-list {
                    margin: 0;
                    padding-left: 20px;
                    list-style-type: disc;
                }

                .terms-list li {
                    margin-bottom: 12px;
                    color: #4b5563;
                    line-height: 1.5;
                    font-size: 14px;
                }

                .terms-list li:last-child {
                    margin-bottom: 0;
                }

                /* Responsive adjustments */
                @media (max-width: 768px) {
                    .enhanced-title {
                        font-size: 2.2rem !important;
                    }
                    
                    .terms-modal-card {
                        margin: 10px;
                        max-height: 90vh;
                    }
                }

                .loading-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    padding: 14px 20px;
                }

                .loading-spinner {
                    border: 4px solid rgba(0, 0, 0, 0.1);
                    border-left-color: #2563eb;
                    border-radius: 50%;
                    width: 24px;
                    height: 24px;
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }
            `}</style>
        </Layout>
    );
};

export default SocialSignIn;