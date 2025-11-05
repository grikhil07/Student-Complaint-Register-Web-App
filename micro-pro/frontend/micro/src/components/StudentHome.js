import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentHome.css';

const StudentHome = () => {
    const navigate = useNavigate();

    const handleAddComplaint = () => {
        navigate('/add-complaint'); // Navigate to Add Complaint page
    };

    const handleViewComplaints = () => {
        navigate('/view-complaints'); // Navigate to View Complaints page
    };

    return (
        <div className="student-home">
            <h2>Welcome to Student Dashboard</h2>
            <div className="student-home-options">
                <button onClick={handleAddComplaint} className="option-button">
                    Add Complaint
                </button>
                <button onClick={handleViewComplaints} className="option-button">
                    View Complaints
                </button>
            </div>
        </div>
    );
};

export default StudentHome;
