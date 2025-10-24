import React, { useState } from 'react';
import axios from 'axios';

type EventData = {
  id?: number;
  title: string;
  description?: string;
  startDateTime: string;
  endDateTime: string;
  location?: string;
};

type Props = {
  event?: EventData;
  onClose: () => void;
  onSaved: () => void;
  defaultStart?: string;
  defaultEnd?: string;
};

export default function EventForm({ event, onClose, onSaved, defaultStart, defaultEnd }: Props) {
  const [title, setTitle] = useState(event?.title || '');
  const [description, setDescription] = useState(event?.description || '');
  const [start, setStart] = useState(event?.startDateTime || defaultStart || '');
  const [end, setEnd] = useState(event?.endDateTime || defaultEnd || '');
  const [location, setLocation] = useState(event?.location || '');

  async function save() {
    if (!title || !start || !end) {
      alert('Title, start and end are required');
      return;
    }

    const payload: EventData = { title, description, startDateTime: start, endDateTime: end, location };

    try {
      if (event?.id) {
        await axios.put(`http://localhost:8080/events/${event.id}`, payload);
      } else {
        await axios.post('http://localhost:8080/events', payload);
      }
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Error saving event');
    }
  }

  async function remove() {
    if (!event?.id) return;
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    try {
      await axios.delete(`http://localhost:8080/events/${event.id}`);
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Error deleting event');
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 50,
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#fff',
      padding: 20,
      border: '1px solid #ccc',
      borderRadius: 5,
      zIndex: 999
    }}>
      <h3>{event ? 'Edit Event' : 'Add Event'}</h3>
      <div>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', marginBottom: 5 }} />
      </div>
      <div>
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', marginBottom: 5 }} />
      </div>
      <div>
        <label>Start: </label>
        <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />
      </div>
      <div>
        <label>End: </label>
        <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} />
      </div>
      <div>
        <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} style={{ width: '100%', marginTop: 5 }} />
      </div>
      <button onClick={save} style={{ marginTop: 10 }}>{event ? 'Save' : 'Create'}</button>
      <button onClick={onClose} style={{ marginLeft: 10 }}>Cancel</button>
      {event?.id && (
        <button onClick={remove} style={{ marginLeft: 10, color: 'red' }}>Delete Event</button>
      )}
    </div>
  );
}
