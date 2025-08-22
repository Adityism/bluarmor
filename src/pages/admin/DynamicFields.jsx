// src/pages/admin/DynamicFields.jsx

import React from 'react';

const DynamicFields = ({ title, fields, setFields }) => {

    const handleAddField = () => {
        setFields([...fields, { key: '', value: '' }]);
    };

    const handleRemoveField = (index) => {
        const newFields = fields.filter((_, i) => i !== index);
        setFields(newFields);
    };

    const handleFieldChange = (index, event) => {
        const newFields = [...fields];
        newFields[index][event.target.name] = event.target.value;
        setFields(newFields);
    };

    return (
        <fieldset className="dynamic-fieldset">
            <legend>{title}</legend>
            {fields.map((field, index) => (
                <div key={index} className="dynamic-field-row">
                    <input
                        name="key"
                        value={field.key}
                        onChange={(e) => handleFieldChange(index, e)}
                        placeholder="Key (e.g., ctaUrl)"
                    />
                    <input
                        name="value"
                        value={field.value}
                        onChange={(e) => handleFieldChange(index, e)}
                        placeholder="Value (e.g., https://...)"
                    />
                    <button type="button" onClick={() => handleRemoveField(index)} className="remove-button">-</button>
                </div>
            ))}
            <button type="button" onClick={handleAddField} className="add-button">+ Add Field</button>
        </fieldset>
    );
};

export default DynamicFields;