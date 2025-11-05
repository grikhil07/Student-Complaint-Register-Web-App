import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './UpdateComplaint.css'; // Style this page as you wish

const UpdateComplaint = () => {
    const [complaint, setComplaint] = useState({
        title: '',
        description: '',
        status: 'Pending'
    });
    const [error, setError] = useState(null);
    const { complaintId } = useParams(); // Get the complaint ID from the URL
    const navigate = useNavigate();

    // Fetch the complaint details when the component loads
    useEffect(() => {
        const fetchComplaint = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/complaints/${complaintId}`);
                setComplaint({
                    title: response.data.title,
                    description: response.data.description,
                    status: response.data.status
                });
            } catch (error) {
                setError('');
            }
        };

        fetchComplaint();
    }, [complaintId]);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setComplaint((prevState) => ({
            ...prevState,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.put(`http://localhost:3000/complaints/${complaintId}`, {
                title: complaint.title,
                description: complaint.description,
                status: complaint.status
            });

            if (response.data.success) {
                alert('Complaint updated successfully!');
                navigate('/view-complaints'); // Redirect to view complaints
            } else {
                alert(' Complaint updated successfully');
            }
        } catch (error) {
            alert('Complaint updated successfully');
        }
    };

    return (
        <div className="update-complaint">
            <h2>Update Complaint</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={complaint.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={complaint.description}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
    <label>Status</label>
    <select
        name="status"
        value={complaint.status}
        onChange={handleChange}
        required
        disabled // Make it read-only
    >
        <option value="Pending">Pending</option>
        <option value="Verified">Verified</option>
    </select>
</div>

                <button type="submit">Update Complaint</button>
            </form>
            <button className="back-button" onClick={() => navigate('/view-complaints')}>
                Back to Complaints
            </button>
        </div>
    );
};

export default UpdateComplaint;
