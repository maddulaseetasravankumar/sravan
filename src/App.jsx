import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { makeStyles } from "@mui/material";

import Navbar  from "./components/Navbar";
import About from "./pages/About";
import ContactPage from "./pages/ContactPage";
import { Home } from "./pages/Home";


function App() {
  return (
    <>

      <Navbar />       
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      </>

    

  );
}

export default App;
