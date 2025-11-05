import React from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentForm from './components/StudentForm';
import Login from './components/Login';
import AdminHome from './components/AdminHome';
import StudentHome from './components/StudentHome';
import AddComplaint from './components/AddComplaint';
import ViewComplaints from './components/ViewComplaints';
import UpdateComplaint from './components/UpdateComplaint';
import VerifiedComplaints from './components/VerifiedComplaints';  // Correct path

import UnverifiedComplaints from './components/UnverifiedComplaints'; // Import the new page

const App = () => {
    return (
        <Router>
            <Routes>
                {/* Student and Admin routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/student-home" element={<StudentHome />} />
                <Route path="/adminhome" element={<AdminHome />} />

                {/* Complaint related routes */}
                <Route path="/add-complaint" element={<AddComplaint />} />
                <Route path="/view-complaints" element={<ViewComplaints />} />
                <Route path="/update-complaint/:complaintId" element={<UpdateComplaint />} />
                <Route path="/verified-complaints" element={<VerifiedComplaints />} />  {/* Verified Complaints */}
                <Route path="/unverified-complaints" element={<UnverifiedComplaints />} /> {/* Add new route */}
                
                {/* Default route */}
                <Route path="/" element={<StudentForm />} />
            </Routes>
        </Router>
    );
};

export default App;
