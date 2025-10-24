import React, { useEffect, useState } from 'react';
import { Calendar, dateFnsLocalizer, Event as REvent } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import axios from 'axios';
import EventForm from './EventForm';

const locales = { 'en-US': undefined };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales
});

type Event = {
  id: number;
  title: string;
  description?: string;
  startDateTime: string;
  endDateTime: string;
  location?: string;
};

export default function CalendarView() {
  const [events, setEvents] = useState<REvent[]>([]);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [creatingEvent, setCreatingEvent] = useState<{ start: string, end: string } | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    try {
      const res = await axios.get<Event[]>('http://localhost:8080/events');
      const mapped = res.data.map(e => {
        const start = new Date(e.startDateTime);
        const end = new Date(e.endDateTime);
        return {
          id: e.id,
          title: e.title,
          start,
          end,
          allDay: false,
          resource: e
        };
      });
      setEvents(mapped);
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteEvent(ev: REvent) {
    if (!window.confirm(`Delete "${ev.title}"?`)) return;
    try {
      await axios.delete(`http://localhost:8080/events/${ev.id}`);
      fetchEvents();
    } catch (err) {
      console.error(err);
      alert('Error deleting event');
    }
  }

  return (
    <div style={{ padding: 10 }}>
      <h1>Calendar</h1>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        selectable
        onSelectSlot={(slotInfo) => {
          // при выделении открываем форму создания события
          const start = slotInfo.start.toISOString().slice(0, 16);
          const end = slotInfo.end.toISOString().slice(0, 16);
          setCreatingEvent({ start, end });
        }}
        onSelectEvent={(ev) => setEditingEvent(ev.resource)}
        onDoubleClickEvent={deleteEvent}
      />

      {/* --- Форма создания события --- */}
      {creatingEvent && (
        <EventForm
          defaultStart={creatingEvent.start}
          defaultEnd={creatingEvent.end}
          onClose={() => setCreatingEvent(null)}
          onSaved={fetchEvents}
        />
      )}

      {/* --- Форма редактирования события --- */}
      {editingEvent && (
        <EventForm
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onSaved={fetchEvents}
        />
      )}
    </div>
  );
}
