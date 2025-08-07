import React from 'react';

const Filters: React.FC = () => {
    return (
        <div className="filters">
            <h2>Filter Events</h2>
            <form>
                <div>
                    <label htmlFor="eventType">Event Type:</label>
                    <select id="eventType">
                        <option value="all">All</option>
                        <option value="workshop">Workshop</option>
                        <option value="webinar">Webinar</option>
                        <option value="conference">Conference</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="mode">Mode:</label>
                    <select id="mode">
                        <option value="all">All</option>
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="date">Date:</label>
                    <input type="date" id="date" />
                </div>
                <div>
                    <label htmlFor="tags">Tags:</label>
                    <input type="text" id="tags" placeholder="Enter tags separated by commas" />
                </div>
                <button type="submit">Apply Filters</button>
            </form>
        </div>
    );
};

export default Filters;