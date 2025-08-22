// src/components/PhoneInput.jsx

import React from 'react';

// --- THIS IS THE KEY CHANGE ---
// We import the 'Input' component directly. This is a basic <input>
// with all the formatting and validation logic built-in, but NO country select UI.
import Input from 'react-phone-number-input/input';

import './PhoneInput.css'; // Your custom CSS for theme integration

const CustomPhoneInput = ({ value, onChange, disabled = false }) => {
  return (
    // We no longer need a container div, we can just return the Input.
    // The styling will be handled by the className.
    <Input
      // --- PROPS FOR THE 'input' COMPONENT ---
      
      // 1. Hardcode the default country for validation and formatting.
      defaultCountry="IN"
      
      // 2. Pass the value and onChange for a controlled component.
      value={value}
      onChange={onChange}
      
      // 3. Pass the disabled state.
      disabled={disabled}
      
      // 4. Add standard input attributes and styling.
      placeholder="Phone number"
      type="tel"
      className="custom-phone-input-single" // A new class for single-input styling
    />
  );
};

export default CustomPhoneInput;