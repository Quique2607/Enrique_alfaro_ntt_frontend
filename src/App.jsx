import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {Users} from "./pages/Users.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <Users />
    </div>
  );
}

export default App;
