import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './StudentForm.css';

const StudentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent the default form submission

        // Debugging: Check the form data before sending the request
        console.log("Form Data on Submit:", formData);

        try {
            const response = await axios.post('http://localhost:3000/students', formData);
            console.log("API Response:", response);

            if (response.status === 201) {
                alert(response.data.message);
                navigate('/login'); // After successful registration, redirect to login
            }
        } catch (error) {
            if (error.response && error.response.data.message) {
                alert(error.response.data.message);
            } else {
                console.error("Error:", error); // Log error details
            }
        }
    };

    const handleLoginRedirect = (e) => {
        e.preventDefault(); // Prevent form submission
        navigate('/login');
    };

    return (
        <div>
            <h2>Register Student</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">Register</button>

                <button onClick={handleLoginRedirect} className="login-redirect-button">
                    Already Registered?
                </button>
            </form>
        </div>
    );
};

export default StudentForm;
