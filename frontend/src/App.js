import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home'
import StudentList from "./components/student/StudentList";
import StageList from "./components/stage/StageList";

const App = () => {
    return (
        <Router>
            <div>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/students" element={<StudentList />} />
                    <Route path="/stages" element={<StageList />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
