import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ViewComplaints.css';  // Style this table as you wish

const ViewComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch the logged-in student's complaints
    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const studentId = 1; // Replace this with dynamic student ID after login (use localStorage or context API)
                const response = await axios.get(`http://localhost:3000/students/${studentId}/complaints`);
                setComplaints(response.data.complaints);
            } catch (error) {
                setError(error.response ? error.response.data.message : 'Failed to fetch complaints');
            }
        };

        fetchComplaints();
    }, []);

    // Handle Delete operation
    const handleDelete = async (complaintId) => {
        try {
            const response = await axios.delete(`http://localhost:3000/complaints/${complaintId}`);
            alert(response.data.message);
            setComplaints(complaints.filter((complaint) => complaint.id !== complaintId)); // Remove deleted complaint from the state
        } catch (error) {
            alert('Failed to delete complaint');
        }
    };

    // Handle Update operation (This can be extended further based on requirements)
    const handleUpdate = (complaintId) => {
        // You can navigate to an update form with the complaintId
        navigate(`/update-complaint/${complaintId}`);
    };

    return (
        <div className="view-complaints">
            <h2>View Complaints</h2>
            {error && <p className="error">{error}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Operation</th> {/* Add an extra column for operations */}
                    </tr>
                </thead>
                <tbody>
                    {complaints.length > 0 ? (
                        complaints.map((complaint) => (
                            <tr key={complaint.id}>
                                <td>{complaint.title}</td>
                                <td>{complaint.description}</td>
                                <td className={complaint.status === 'Verified' ? 'verified' : 'pending'}>
                                    {complaint.status}
                                </td>
                                <td>
                                    <button className="update-btn" onClick={() => handleUpdate(complaint.id)}>
                                        Update
                                    </button>
                                    <button className="delete-btn" onClick={() => handleDelete(complaint.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">No complaints found.</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* <button className="hidden-button" onClick={() => navigate('/StudentHome')}>
                Back to Dashboard
            </button> */}
        </div>
    );
};

export default ViewComplaints;
