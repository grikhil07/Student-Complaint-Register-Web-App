import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './VerifiedComplaints.css'; // Ensure your custom CSS is defined
const VerifiedComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [error, setError] = useState(null);

    // Fetch complaints with status 'Verified'
    useEffect(() => {
        const fetchVerifiedComplaints = async () => {
            try {
                const response = await axios.get('http://localhost:3000/complaints?status=Verified');
                setComplaints(response.data);
            } catch (error) {
                setError('Failed to fetch verified complaints');
                console.error("Error fetching complaints:", error);
            }
        };

        fetchVerifiedComplaints();
    }, []);

    // Handle unverification of complaints
    const handleUnverify = async (complaintId) => {
        try {
            const response = await axios.put(`http://localhost:3000/complaints/${complaintId}`, {
                status: 'Pending',
            });

            if (response.data.success) {
                // On successful unverification, update the local state
                setComplaints(complaints.map((complaint) =>
                    complaint.id === complaintId
                        ? { ...complaint, status: 'Pending' }
                        : complaint
                ));
                alert('Complaint unverified successfully!');
            } else {
                alert('Failed to unverify complaint');
            }
        } catch (error) {
            alert('Error unverifying complaint');
        }
    };

    return (
        <div className="verified-complaints">
    <h2>Verified Complaints</h2>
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
                        <td className="status-verified">{complaint.status}</td>
                        <td>
                            <button className="unverify-btn" onClick={() => handleUnverify(complaint.id)}>
                                Unverify
                            </button>
                        </td>
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="4">No verified complaints found.</td>
                </tr>
            )}
        </tbody>
    </table>
</div>

    );
};

export default VerifiedComplaints;
