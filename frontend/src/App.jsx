import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./components/Home";
import DonorReg from "./components/DonorReg";
import FindDonor from "./components/FindDonor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/register" element={<DonorReg />} />
        <Route path="/find" element={<FindDonor/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
