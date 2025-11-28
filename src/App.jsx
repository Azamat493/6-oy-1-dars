import React from 'react';
import { Button } from "antd";
import Login from './components/Login';
import SignUp from './components/SignUp';
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div>
        <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
    </Routes>
    </div>
  );
}
export default App;