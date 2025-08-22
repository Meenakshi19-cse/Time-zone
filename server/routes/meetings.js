const express = require('express');
const router = express.Router();
const { format, toZonedTime } = require('date-fns-tz');
const { parseISO } = require('date-fns');

// In-memory storage for meetings
let meetings = [];
let nextId = 1;

// Common timezones for reference
const timezones = [
  { id: 1, name: 'UTC', offset: '+00:00', description: 'Coordinated Universal Time' },
  { id: 2, name: 'America/New_York', offset: '-05:00', description: 'Eastern Time' },
  { id: 3, name: 'America/Chicago', offset: '-06:00', description: 'Central Time' },
  { id: 4, name: 'America/Denver', offset: '-07:00', description: 'Mountain Time' },
  { id: 5, name: 'America/Los_Angeles', offset: '-08:00', description: 'Pacific Time' },
  { id: 6, name: 'Europe/London', offset: '+00:00', description: 'Greenwich Mean Time' },
  { id: 7, name: 'Europe/Paris', offset: '+01:00', description: 'Central European Time' },
  { id: 8, name: 'Asia/Tokyo', offset: '+09:00', description: 'Japan Standard Time' },
  { id: 9, name: 'Asia/Shanghai', offset: '+08:00', description: 'China Standard Time' },
  { id: 10, name: 'Australia/Sydney', offset: '+10:00', description: 'Australian Eastern Time' }
];

// Get all meetings
router.get('/', (req, res) => {
  try {
    // Sort meetings by start time
    const sortedMeetings = [...meetings].sort((a, b) => 
      new Date(a.start_time) - new Date(b.start_time)
    );
    res.json(sortedMeetings);
  } catch (error) {
    console.error('Error fetching meetings:', error);
    res.status(500).json({ error: 'Failed to fetch meetings' });
  }
});

// Create a new meeting
router.post('/', (req, res) => {
  try {
    const { title, description, start_time, end_time, timezone } = req.body;
    
    const newMeeting = {
      id: nextId++,
      title,
      description: description || '',
      start_time,
      end_time,
      timezone,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    meetings.push(newMeeting);
    
    res.status(201).json({ 
      id: newMeeting.id, 
      message: 'Meeting created successfully' 
    });
  } catch (error) {
    console.error('Error creating meeting:', error);
    res.status(500).json({ error: 'Failed to create meeting' });
  }
});

// Get available timezones
router.get('/timezones', (req, res) => {
  try {
    res.json(timezones);
  } catch (error) {
    console.error('Error fetching timezones:', error);
    res.status(500).json({ error: 'Failed to fetch timezones' });
  }
});

// Convert time between timezones
router.post('/convert-time', (req, res) => {
  try {
    const { datetime, fromTimezone, toTimezone } = req.body;
    
    const date = parseISO(datetime);
    const zonedTime = toZonedTime(date, fromTimezone);
    const convertedTime = format(zonedTime, "yyyy-MM-dd'T'HH:mm:ss", { timeZone: toTimezone });
    
    res.json({ 
      original: datetime,
      converted: convertedTime,
      fromTimezone,
      toTimezone
    });
  } catch (error) {
    console.error('Error converting time:', error);
    res.status(400).json({ error: 'Invalid time conversion parameters' });
  }
});

module.exports = router;
