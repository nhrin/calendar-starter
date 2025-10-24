import React from 'react';
import CalendarView from './components/CalendarView';
import AddEvent from './components/AddEvent';

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Simple Calendar</h1>
      <CalendarView /> {}
    </div>
  );
}
