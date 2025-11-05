import React, { useState } from 'react';
import axios from 'axios';
import './AddComplaint.css';

const AddComplaint = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Make sure the student ID is being sent in the request body if needed
            const studentId = 1; // Change to dynamic student ID based on your authentication flow
            const response = await axios.post('http://localhost:3000/complaints', {
                student_id: studentId,
                title: formData.title,
                description: formData.description,
            });

            if (response.status === 200) {
                alert('Complaint submitted successfully!');
                // Redirect to another page if needed, e.g., navigate('/view-complaints');
            } else {
                setError('Failed to submit the complaint. Please try again.');
            }
        } catch (error) {
            setError('Failed to submit the complaint. Please try again.');
            console.error(error);
        }
    };

    return (
        <div className="add-complaint">
            <h2>Add Complaint</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">Submit Complaint</button>
            </form>
        </div>
    );
};

export default AddComplaint;
