import React, { useState, useEffect } from 'react';

type EventType = { id: string | number; name: string };

const AdminPortal: React.FC = () => {
    const [events, setEvents] = useState<EventType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await fetch('/api/events');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setEvents(data);
        } catch (error) {
            if (error instanceof Error) setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (eventData: any) => {
        try {
            const response = await fetch('/api/events', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(eventData),
            });
            if (!response.ok) {
                throw new Error('Failed to create event');
            }
            fetchEvents(); // Refresh the event list
        } catch (error) {
            if (error instanceof Error) setError(error.message);
        }
    };

    const handleUpdateEvent = async (eventId: string | number, updatedData: any) => {
        try {
            const response = await fetch(`/api/events/${eventId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedData),
            });
            if (!response.ok) {
                throw new Error('Failed to update event');
            }
            fetchEvents(); // Refresh the event list
        } catch (error) {
            if (error instanceof Error) setError(error.message);
        }
    };

    const handleDeleteEvent = async (eventId: string | number) => {
        try {
            const response = await fetch(`/api/events/${eventId}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete event');
            }
            fetchEvents(); // Refresh the event list
        } catch (error) {
            if (error instanceof Error) setError(error.message);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Admin Portal</h1>
            <button onClick={() => handleCreateEvent({ /* event data */ })}>Create Event</button>
            <ul>
                {events.map(event => (
                    <li key={event.id}>
                        {event.name}
                        <button onClick={() => handleUpdateEvent(event.id, { /* updated data */ })}>Update</button>
                        <button onClick={() => handleDeleteEvent(event.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminPortal;