import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function EventDetails() {
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
      axios.get('http://localhost:8080/events/' + id).then(r => setEvent(r.data));
    }
  }, []);

  if (!event) return <div>Loading...</div>;

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p>Start: {new Date(event.startDateTime).toLocaleString()}</p>
      <p>End: {new Date(event.endDateTime).toLocaleString()}</p>
    </div>
  );
}
