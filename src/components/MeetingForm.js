import React, { useState } from 'react';
import TimeZoneSelector from './TimeZoneSelector';

const MeetingForm = ({ onMeetingCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    timezone: 'UTC'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTimezoneChange = (timezone) => {
    setFormData(prev => ({
      ...prev,
      timezone
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/meetings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          start_time: formData.startTime,
          end_time: formData.endTime,
          timezone: formData.timezone
        })
      });

      if (response.ok) {
        const result = await response.json();
        alert('Meeting created successfully!');
        setFormData({
          title: '',
          description: '',
          startTime: '',
          endTime: '',
          timezone: 'UTC'
        });
        onMeetingCreated();
      } else {
        throw new Error('Failed to create meeting');
      }
    } catch (error) {
      console.error('Error creating meeting:', error);
      alert('Error creating meeting. Please try again.');
    }
  };

  return (
    <div className="meeting-form">
      <h2>Schedule New Meeting</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Meeting Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="Enter meeting title"
          />
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter meeting description"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>Start Time:</label>
          <input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>End Time:</label>
          <input
            type="datetime-local"
            name="endTime"
            value={formData.endTime}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <TimeZoneSelector
            selectedTimezone={formData.timezone}
            onTimezoneChange={handleTimezoneChange}
            label="Timezone:"
          />
        </div>

        <button type="submit" className="submit-btn">
          Schedule Meeting
        </button>
      </form>
    </div>
  );
};

export default MeetingForm;
