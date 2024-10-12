import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import StudentList from "./components/student/StudentList";
import StageList from "./components/stage/StageList";
import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import { AuthProvider } from './components/auth/AuthContext';
import PrivateRoute from './components/auth/PrivateRoute';
import EnterpriseList from "./components/enterprise/EnterpriseList";

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <div>
                    <Navbar />
                    <Routes>
                        <Route path="/login" element={<LoginForm />} />
                        <Route path="/register" element={<RegisterForm />} />
                        <Route
                            path="/"
                            element={<PrivateRoute element={<Home />} />}
                        />
                        <Route
                            path="/students"
                            element={<PrivateRoute element={<StudentList />} />}
                        />
                        <Route
                            path="/stages"
                            element={<PrivateRoute element={<StageList />} />}
                        />
                        <Route
                            path="/enterprises"
                            element={<PrivateRoute element={<EnterpriseList />} />}
                        />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;