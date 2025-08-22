// src/pages/admin/CampaignAdmin.jsx

import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
// The DynamicFields component is no longer needed or imported.
import './CampaignAdmin.css';

// Predefined options for your enum-like fields, matching your Swift enums
const CAMPAIGN_TYPES = ['upgradeOffer', 'exchangeOffer', 'informative', 'meetup'];
const CAMPAIGN_STATUSES = ['draft', 'active', 'paused', 'expired', 'completed'];
const TIMEZONES = ["Asia/Kolkata", "UTC", "America/New_York", "Europe/London"];
const ASSET_POSITIONS = ['topBanner', 'middleBanner', 'fullScreen'];

const toISOStringWithoutMilliseconds = (date) => {
    if (!date) return '';
    // Get the standard ISO string (e.g., "2025-08-01T08:00:00.123Z")
    const iso = date.toISOString();
    // Find the period and slice the string just before it, then add the 'Z' back.
    return iso.slice(0, iso.indexOf('.')) + 'Z';
};

const CampaignAdmin = () => {
    // State for the main, flat campaign properties
    const [campaign, setCampaign] = useState({
        id: '',
        title: '',
        description: '',
        type: CAMPAIGN_TYPES[0],
        startTime: null,
        endTime: null,
        timezone: TIMEZONES[0],
        status: CAMPAIGN_STATUSES[0],
        termsAndConditions: '',
        createdBy: '',
    });

    // Separate state for each of the nested objects
    const [offerDetails, setOfferDetails] = useState({ ctaUrl: '' });
    const [constraints, setConstraints] = useState({ eligibleModels: '' });
    const [assets, setAssets] = useState({
        position: [],
        backDropAsset: {
            topBanner: '',
            middleBanner: '',
            fullScreen: '',
        }
    });
    
    const [isLoading, setIsLoading] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [error, setError] = useState('');

    // Generic handler for simple input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCampaign(prev => ({ ...prev, [name]: value }));
    };

    // Handler for the multi-select position field
    const handleAssetPositionChange = (e) => {
        const { options } = e.target;
        const selectedPositions = [];
        for (let i = 0; i < options.length; i++) {
            if (options[i].selected) {
                selectedPositions.push(options[i].value);
            }
        }
        setAssets(prev => ({ ...prev, position: selectedPositions }));
    };

    // Main submission handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setResponseMessage('');

        // Frontend validation for all mandatory fields
        const mandatoryFields = { ...campaign, ...offerDetails, ...constraints };
        for (const [key, value] of Object.entries(mandatoryFields)) {
            if (value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
                setError(`Error: Field '${key}' is mandatory. Please fill all fields.`);
                return;
            }
        }
        if (assets.position.length === 0) {
            setError(`Error: Field 'Asset Positions' is mandatory.`);
            return;
        }
        
        setIsLoading(true);

        // Submission timeout logic
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
            controller.abort();
            setIsLoading(false);
        }, 10000);

        // Construct the final payload to exactly match the Swift Codable structs
        const payload = {
            topic: "ios_users", // This was missing from my last version
            ttl: Number(3600), // This was also missing
            
            campaign: {
                // Map the form state `id` to the payload's `id`
                id: campaign.id,
                title: campaign.title,
                
                // Map the form state `description` to the payload's `description`
                description: campaign.description, 
                
                type: campaign.type,
                startTime: toISOStringWithoutMilliseconds(campaign.startTime),
                endTime: toISOStringWithoutMilliseconds(campaign.endTime),
                timezone: campaign.timezone,
                status: campaign.status,
                termsAndConditions: campaign.termsAndConditions,
                createdAt: toISOStringWithoutMilliseconds(new Date()),
                createdBy: campaign.createdBy,
                
                // The nested objects are built from their respective state hooks
                offerDetails: {
                    ctaUrl: offerDetails.ctaUrl || null
                },
                constraints: {
                    eligibleModels: constraints.eligibleModels.split(',').map(s => Number(s.trim())).filter(n => !isNaN(n))
                },
                assets: {
                    position: assets.position,
                    backDropAsset: Object.entries(assets.backDropAsset).reduce((acc, [key, value]) => {
                        if (assets.position.includes(key) && value) {
                            acc[key] = value;
                        }
                        return acc;
                    }, {})
                }
            },
        };

        try {
            const response = await fetch("https://campaign-script-prod-1096271585166.asia-south1.run.app", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || `Request failed with status ${response.status}`);
            }
            setResponseMessage(`Success! Campaign sent with Message ID: ${data.messageId}`);
        } catch (err) {
            if (err.name === 'AbortError') {
                setError("Request timed out after 10 seconds. Please try again.");
            } else {
                setError(`Submission Error: ${err.message}`);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="admin-container">
            <h1>Campaign Creation Panel</h1>
            <p>All fields are mandatory.</p>
            <form className="admin-form" onSubmit={handleSubmit}>
                
                <label htmlFor="id">Campaign ID (UUID)</label>
                <div className="input-with-button">
                    <input id="id" name="id" value={campaign.id} readOnly placeholder="Click button to generate" />
                    <button type="button" onClick={() => setCampaign(prev => ({ ...prev, id: uuidv4() }))} className="generate-button">Generate</button>
                </div>
                
                <label htmlFor="title">Title</label>
                <input id="title" name="title" value={campaign.title} onChange={handleChange} />

                <label htmlFor="description">Description</label>
                <textarea id="description" name="description" value={campaign.description} onChange={handleChange} />

                <label htmlFor="type">Campaign Type</label>
                <select id="type" name="type" value={campaign.type} onChange={handleChange}>
                    {CAMPAIGN_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                </select>

                <label htmlFor="status">Status</label>
                <select id="status" name="status" value={campaign.status} onChange={handleChange}>
                    {CAMPAIGN_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
                </select>

                <label htmlFor="startTime">Start Time</label>
                <DatePicker
                    id="startTime"
                    selected={campaign.startTime}
                    onChange={(date) => setCampaign(prev => ({ ...prev, startTime: date }))}
                    showTimeSelect
                    dateFormat="MMMM d, yyyy h:mm aa"
                    className="date-picker-input"
                    placeholderText="Select start date and time"
                />

                <label htmlFor="endTime">End Time</label>
                <DatePicker
                    id="endTime"
                    selected={campaign.endTime}
                    onChange={(date) => setCampaign(prev => ({ ...prev, endTime: date }))}
                    showTimeSelect
                    dateFormat="MMMM d, yyyy h:mm aa"
                    className="date-picker-input"
                    placeholderText="Select end date and time"
                />
                
                <label htmlFor="timezone">Timezone</label>
                <select id="timezone" name="timezone" value={campaign.timezone} onChange={handleChange}>
                    {TIMEZONES.map(tz => <option key={tz} value={tz}>{tz}</option>)}
                </select>

                <label htmlFor="createdBy">Created By</label>
                <input id="createdBy" name="createdBy" value={campaign.createdBy} onChange={handleChange} />

                <label htmlFor="termsAndConditions">Terms & Conditions URL</label>
                <input id="termsAndConditions" name="termsAndConditions" value={campaign.termsAndConditions} onChange={handleChange} />

                <fieldset className="dynamic-fieldset">
                    <legend>Offer Details</legend>
                    <label htmlFor="ctaUrl">CTA URL</label>
                    <input id="ctaUrl" name="ctaUrl" value={offerDetails.ctaUrl} onChange={(e) => setOfferDetails({ ctaUrl: e.target.value })} />
                </fieldset>

                <fieldset className="dynamic-fieldset">
                    <legend>Constraints</legend>
                    <label htmlFor="eligibleModels">Eligible Models (comma-separated numbers)</label>
                    <input id="eligibleModels" name="eligibleModels" value={constraints.eligibleModels} onChange={(e) => setConstraints({ eligibleModels: e.target.value })} placeholder="e.g., 404, 505" />
                </fieldset>

                <fieldset className="dynamic-fieldset">
                    <legend>Assets</legend>
                    <label htmlFor="assetPosition">Asset Positions (Hold Cmd/Ctrl to select multiple)</label>
                    <select id="assetPosition" name="assetPosition" multiple={true} value={assets.position} onChange={handleAssetPositionChange} className="multi-select">
                        {ASSET_POSITIONS.map(pos => <option key={pos} value={pos}>{pos}</option>)}
                    </select>
                    
                    {assets.position.includes('topBanner') && (
                        <>
                            <label htmlFor="topBannerUrl">Top Banner URL</label>
                            <input id="topBannerUrl" value={assets.backDropAsset.topBanner} onChange={(e) => setAssets(prev => ({ ...prev, backDropAsset: { ...prev.backDropAsset, topBanner: e.target.value } }))} />
                        </>
                    )}
                    {assets.position.includes('middleBanner') && (
                        <>
                            <label htmlFor="middleBannerUrl">Middle Banner URL</label>
                            <input id="middleBannerUrl" value={assets.backDropAsset.middleBanner} onChange={(e) => setAssets(prev => ({ ...prev, backDropAsset: { ...prev.backDropAsset, middleBanner: e.target.value } }))} />
                        </>
                    )}
                    {assets.position.includes('fullScreen') && (
                        <>
                            <label htmlFor="fullScreenUrl">Full Screen URL</label>
                            <input id="fullScreenUrl" value={assets.backDropAsset.fullScreen} onChange={(e) => setAssets(prev => ({ ...prev, backDropAsset: { ...prev.backDropAsset, fullScreen: e.target.value } }))} />
                        </>
                    )}
                </fieldset>
                
                <button type="submit" className="submit-button" disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Campaign'}
                </button>
            </form>

            {error && <div className="response-message error">{error}</div>}
            {responseMessage && <div className="response-message success">{responseMessage}</div>}
        </div>
    );
};

export default CampaignAdmin;