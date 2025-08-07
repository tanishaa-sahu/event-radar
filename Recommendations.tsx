import React from 'react';

const Recommendations: React.FC = () => {
    // Sample data for recommendations
    const recommendedEvents = [
        { id: 1, title: 'Tech Conference 2023', date: '2023-11-15', description: 'Join us for the annual tech conference.' },
        { id: 2, title: 'Art Exhibition', date: '2023-12-01', description: 'Explore the latest art from local artists.' },
        { id: 3, title: 'Music Festival', date: '2023-12-10', description: 'Enjoy a weekend of live music and fun.' },
    ];

    return (
        <div className="recommendations">
            <h2>Recommended Events</h2>
            <ul>
                {recommendedEvents.map(event => (
                    <li key={event.id}>
                        <h3>{event.title}</h3>
                        <p>{event.date}</p>
                        <p>{event.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Recommendations;