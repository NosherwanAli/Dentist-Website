import React from 'react';
import './App.css';
import Home from './components/Home';
import Login from './components/Login'
import {Routes, Route, Navigate } from 'react-router-dom'

// import './css/form.css'
// import './css/responsive-style.css'
// import './css/style.css'

const ProtectedRoute = ({ children }) => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  return loggedInUser ? children : <Navigate to="/login" />;
};


function App() {
  return (
    
    <>
    <Routes>
      <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>}/>
      <Route path='/login' element={<Login/>}/>
        <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>  
    </>
  );
}

export default App;
