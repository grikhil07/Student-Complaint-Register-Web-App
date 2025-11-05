import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        userType: 'student', // Default user type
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
        e.preventDefault();

        try {
            let endpoint;
            let data = {
                email: formData.email,
                password: formData.password
            };

            // Admin login with fixed credentials
            if (formData.userType === 'admin') {
                if (formData.email !== 'admin@gmail.com' || formData.password !== 'admin@123') {
                    return alert('Invalid admin credentials');
                }
                // Admin login success - Navigate to Admin Home
                alert('Admin login successful!');
                navigate('/adminhome');  // Ensure this path matches with the route in App.js
                return;
            }

            // Student login - Send request to the student login endpoint
            endpoint = 'http://localhost:3000/students/login';

            const response = await axios.post(endpoint, data);

            if (response.data.success) {
                // Student login success - Navigate to Student Home
                alert('Student login successful!');
                navigate('/student-home');
            } else {
                alert('Invalid student credentials');
            }
        } catch (error) {
            if (error.response && error.response.data.message) {
                alert(error.response.data.message);
            } else {
                console.error(error);
                alert('Something went wrong, please try again later.');
            }
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>User Type:</label>
                    <select
                        name="userType"
                        value={formData.userType}
                        onChange={handleChange}
                        required
                    >
                        <option value="student">Student</option>
                        <option value="admin">Admin</option>
                    </select>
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
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
