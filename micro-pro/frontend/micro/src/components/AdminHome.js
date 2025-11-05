import React from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate
import './AdminHome.css';

const AdminHome = () => {
    const navigate = useNavigate();  // Initialize the navigate function

    const handleUnverifiedComplaints = () => {
        navigate('/unverified-complaints');  // Navigate to the unverified complaints page
    };

    const handleVerifiedComplaints = () => {
        navigate('/verified-complaints');  // Navigate to the verified complaints page (if you have it)
    };

    return (
        <div className="admin-home-container">
            <h2>Admin Dashboard</h2>
            <div className="admin-options">
                <button className="complaints-btn" onClick={handleUnverifiedComplaints}>Unverified Complaints</button>
                <button className="complaints-btn" onClick={handleVerifiedComplaints}>Verified Complaints</button>
            </div>
        </div>
    );
};

export default AdminHome;
