import React from 'react';
import Select from 'react-select';

const TimeZoneSelector = ({ selectedTimezone, onTimezoneChange, label }) => {
  // Common timezones for the dropdown
  const timezoneOptions = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'America/New York (EST)' },
    { value: 'America/Chicago', label: 'America/Chicago (CST)' },
    { value: 'America/Denver', label: 'America/Denver (MST)' },
    { value: 'America/Los_Angeles', label: 'America/Los Angeles (PST)' },
    { value: 'Europe/London', label: 'Europe/London (GMT)' },
    { value: 'Europe/Paris', label: 'Europe/Paris (CET)' },
    { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
    { value: 'Asia/Shanghai', label: 'Asia/Shanghai (CST)' },
    { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST)' },
    { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)'}, 
    { value: 'Asia/Dubai', label: 'Asia/Dubai (GST)'},
    { value: 'Europe/Berlin', label: 'Europe/Berlin (CET)'},
    { value: 'Europe/Moscow', label: 'Europe/Moscow (MSK)'},
    { value: 'America/Toronto', label: 'America/Toronto (EST)'},
    { value: 'America/Vancouver', label: 'America/Vancouver (PST)'},
    { value: 'America/Sao_Paulo', label: 'America/Sao Paulo (BRT)'},
    { value: 'Africa/Johannesburg', label: 'Africa/Johannesburg (SAST)'},
    { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT)'},
    { value: 'Asia/Hong_Kong', label: 'Asia/Hong Kong (HKT)'}
  ];

  return (
    <div className="timezone-selector">
      <label>{label}</label>
      <Select
        value={timezoneOptions.find(option => option.value === selectedTimezone)}
        onChange={(selectedOption) => onTimezoneChange(selectedOption.value)}
        options={timezoneOptions}
        placeholder="Select timezone..."
        isSearchable
      />
    </div>
  );
};

export default TimeZoneSelector;
