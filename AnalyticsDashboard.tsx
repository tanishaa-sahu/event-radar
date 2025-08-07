import React from 'react';

const AnalyticsDashboard: React.FC = () => {
    // Sample data for demonstration
    const participationData = [
        { event: 'Event 1', participants: 120 },
        { event: 'Event 2', participants: 75 },
        { event: 'Event 3', participants: 200 },
    ];

    const engagementData = [
        { event: 'Event 1', engagementRate: 85 },
        { event: 'Event 2', engagementRate: 60 },
        { event: 'Event 3', engagementRate: 90 },
    ];

    return (
        <div>
            <h1>Analytics Dashboard</h1>
            <h2>Participation Metrics</h2>
            <ul>
                {participationData.map((data, index) => (
                    <li key={index}>
                        {data.event}: {data.participants} participants
                    </li>
                ))}
            </ul>
            <h2>Engagement Metrics</h2>
            <ul>
                {engagementData.map((data, index) => (
                    <li key={index}>
                        {data.event}: {data.engagementRate}% engagement rate
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AnalyticsDashboard;