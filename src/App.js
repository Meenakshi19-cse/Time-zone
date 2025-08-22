import React, { useState } from 'react';
import MeetingForm from './components/MeetingForm';
import MeetingList from './components/MeetingList';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleMeetingCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Time Zone Meeting Planner</h1>
        <p>Schedule and manage meetings across different time zones</p>
      </header>
      
      <main className="app-main">
        <div className="container">
          <MeetingForm onMeetingCreated={handleMeetingCreated} />
          <MeetingList refreshTrigger={refreshTrigger} />
        </div>
      </main>
    </div>
  );
}

export default App;
