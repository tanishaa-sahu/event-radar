import React from 'react';
import EventFeed from '../components/EventFeed';
import Filters from '../components/Filters';
import CalendarNotifications from '../components/CalendarNotifications';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Welcome to EventRadar</h1>
            <Filters />
            <CalendarNotifications />
            <EventFeed />
        </div>
    );
};

export default Home;