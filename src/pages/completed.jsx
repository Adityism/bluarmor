import React from 'react';
import './common.css';
import Layout from '../components/Layout';

const Completed = ({ isLoggedIn, isWebView }) => {
    const handleWhatsAppClick = () => {
        const phoneNumber = '9606718202';
        const message = encodeURIComponent('Hi! I need help with my submission. Can you please assist me?');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <Layout isLoggedIn={isLoggedIn} isWebView={isWebView}>
            <div style={{
                marginTop: '80px',
                marginBottom: '60px'
            }}>
                <h2 style={{ 
                    margin: '0 0 24px 0', 
                    fontSize: '32px',
                    fontWeight: '600',
                    color: 'white',
                    textAlign: 'left'
                }}>
                    Thank you! We've received your details!
                </h2>
                
                <p style={{ 
                    margin: '0 0 30px 0', 
                    color: '#ccc', 
                    fontSize: '18px',
                    lineHeight: '1.6',
                    textAlign: 'justify'
                }}>
                    We've successfully received your details and your details are now in the verification queue. Our team is on it, and within 24 hours, your exclusive ₹7000 OFF discount code will be sent to you on WhatsApp and Email.
                </p>
                
                <p style={{ 
                    margin: '0 0 50px 0', 
                    color: 'white', 
                    fontSize: '20px',
                    fontWeight: '600',
                    lineHeight: '1.6',
                    textAlign: 'left'
                }}>
                    So get ready — your ride is about to get a whole lot smarter!
                </p>

                <h3 style={{ 
                    color: 'white', 
                    marginBottom: '16px', 
                    fontSize: '20px',
                    fontWeight: '600',
                    textAlign: 'left'
                }}>
                    Need Help?
                </h3>
                
                <p style={{ 
                    color: '#ccc', 
                    marginBottom: '20px', 
                    lineHeight: '1.6',
                    fontSize: '18px',
                    textAlign: 'justify'
                }}>
                    If you face any issues or need assistance, reach out to us on WhatsApp at <strong style={{ color: 'white' }}>96067 18202</strong>. Our team will be happy to assist!
                </p>
            </div>
        </Layout>
    );
};

export default Completed;