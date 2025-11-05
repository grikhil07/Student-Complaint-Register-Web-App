import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UnverifiedComplaints.css'; // Ensure your custom CSS is defined

const UnverifiedComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true); // To handle loading state

    // Fetch complaints with status 'Pending'
    useEffect(() => {
        const fetchUnverifiedComplaints = async () => {
            try {
                const response = await axios.get('http://localhost:3000/complaints?status=Pending');
                setComplaints(response.data);
            } catch (error) {
                setError('Failed to fetch unverified complaints');
                console.error("Error fetching complaints:", error);
            } finally {
                setLoading(false); // Set loading to false after data fetch attempt
            }
        };

        fetchUnverifiedComplaints();
    }, []); // This runs only once when the component is mounted

    // Handle verification of complaints
    const handleVerify = async (complaintId) => {
        try {
            // Send PUT request to update status to 'Verified'
            const response = await axios.put(`http://localhost:3000/complaints/${complaintId}`, {
                status: 'Verified',
            });

            if (response.data.success) {
                // On successful verification, update the local state
                setComplaints((prevComplaints) => 
                    prevComplaints.map((complaint) => 
                        complaint.id === complaintId 
                        ? { ...complaint, status: 'Verified' } 
                        : complaint
                    )
                );
                alert('Complaint verified successfully!');
            } else {
                alert('Failed to verify complaint');
            }
        } catch (error) {
            alert('Error verifying complaint');
        }
    };

    // Render loading or errors if applicable
    if (loading) {
        return <div>Loading unverified complaints...</div>;
    }

    return (
        <div className="unverified-complaints">
            <h2>Unverified Complaints</h2>
            {error && <p className="error">{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Operation</th>
                    </tr>
                </thead>
                <tbody>
                    {complaints.length > 0 ? (
                        complaints.map((complaint) => (
                            <tr key={complaint.id}>
                                <td>{complaint.title}</td>
                                <td>{complaint.description}</td>
                                <td className={`status-${complaint.status.toLowerCase()}`}>{complaint.status}</td>
                                <td>
                                    {complaint.status === 'Pending' && (
                                        <button 
                                            className="verify-btn" 
                                            onClick={() => handleVerify(complaint.id)}>
                                            Verify
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">No unverified complaints found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default UnverifiedComplaints;
