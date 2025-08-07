import React from 'react';
import UserProfile from '../components/UserProfile';
import Recommendations from '../components/Recommendations';

const Profile: React.FC = () => {
    return (
        <div>
            <h1>User Profile</h1>
            <UserProfile />
            <Recommendations />
        </div>
    );
};

export default Profile;