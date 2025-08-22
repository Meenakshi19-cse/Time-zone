import React, { useState, useEffect } from 'react';
import { format, toZonedTime } from 'date-fns-tz';
import { parseISO } from 'date-fns';

const MeetingList = ({ refreshTrigger }) => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimezone, setSelectedTimezone] = useState('UTC');

  useEffect(() => {
    fetchMeetings();
  }, [refreshTrigger]);

  const fetchMeetings = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/meetings');
      if (response.ok) {
        const data = await response.json();
        setMeetings(data);
      } else {
        throw new Error('Failed to fetch meetings');
      }
    } catch (error) {
      console.error('Error fetching meetings:', error);
      alert('Error fetching meetings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const convertToTimezone = (datetime, fromTimezone, toTimezone) => {
    try {
      const date = parseISO(datetime);
      const zonedTime = toZonedTime(date, fromTimezone);
      return format(zonedTime, "yyyy-MM-dd HH:mm", { timeZone: toTimezone });
    } catch (error) {
      return datetime;
    }
  };

  if (loading) {
    return <div className="loading">Loading meetings...</div>;
  }

  return (
    <div className="meeting-list">
      <h2>Scheduled Meetings</h2>
      
      <div className="timezone-filter">
        <label>View times in: </label>
        <select 
          value={selectedTimezone} 
          onChange={(e) => setSelectedTimezone(e.target.value)}
        >
          <option value="UTC">UTC</option>
          <option value="America/New_York">New York (EST)</option>
          <option value="America/Chicago">Chicago (CST)</option>
          <option value="America/Los_Angeles">Los Angeles (PST)</option>
          <option value="Europe/London">London (GMT)</option>
          <option value="Europe/Paris">Paris (CET)</option>
          <option value="Asia/Tokyo">Tokyo (JST)</option>
        </select>
      </div>

      {meetings.length === 0 ? (
        <p className="no-meetings">No meetings scheduled yet.</p>
      ) : (
        <div className="meetings-grid">
          {meetings.map(meeting => (
            <div key={meeting.id} className="meeting-card">
              <h3>{meeting.title}</h3>
              {meeting.description && (
                <p className="description">{meeting.description}</p>
              )}
              <div className="time-info">
                <strong>Original Time ({meeting.timezone}):</strong><br />
                Start: {format(parseISO(meeting.start_time), "yyyy-MM-dd HH:mm")}<br />
                End: {format(parseISO(meeting.end_time), "yyyy-MM-dd HH:mm")}
              </div>
              <div className="time-info converted">
                <strong>Converted to {selectedTimezone}:</strong><br />
                Start: {convertToTimezone(meeting.start_time, meeting.timezone, selectedTimezone)}<br />
                End: {convertToTimezone(meeting.end_time, meeting.timezone, selectedTimezone)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MeetingList;
