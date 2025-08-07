import React, { useEffect, useState } from 'react';
import { getUpcomingEvents } from '../services/api';
import { Notification } from '../types';

const CalendarNotifications: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            const events = await getUpcomingEvents();
            setNotifications(events);
        };

        fetchNotifications();
    }, []);

    return (
        <div>
            <h2>Upcoming Events</h2>
            <ul>
                {notifications.map((event) => (
                    <li key={event.id}>
                        <strong>{event.title}</strong> - {event.date}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CalendarNotifications;