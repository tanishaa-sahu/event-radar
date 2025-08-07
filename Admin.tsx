import React from 'react';
import AdminPortal from './AdminPortal';
import AnalyticsDashboard from './AnalyticsDashboard';

const Admin = () => {
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <AdminPortal />
            <AnalyticsDashboard />
        </div>
    );
};

export default Admin;