import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RegisterPatient from "./pages/RegisterPatient";
import Dashboard from "./pages/Dashboard";
import "./App.css"; 

export default function App() {
  return (
    <BrowserRouter>
      <div className="main-wrapper"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registrar" element={<RegisterPatient />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}