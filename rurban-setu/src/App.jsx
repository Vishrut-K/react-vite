// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Food from "./components/Food";
import About from "./components/About";
import Contact from "./components/Contact";
import Jewellery from "./components/Jewellery";
import Handicrafts from "./components/Handicrafts";
import EcoProducts from "./components/EcoProducts";
import Wellness from "./components/Wellness";
import Cloths from "./components/Cloths";
import HomePage from "./components/HomePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
<Route path="/food" element={<Food />} />
<Route path="/jewellery" element={<Jewellery />} />
<Route path="/handicrafts" element={<Handicrafts/>}/>
<Route path="/eco-products" element={<EcoProducts/>}/>
<Route path="/wellness" element={<Wellness/>}/>
<Route path="/Cloths" element={<Cloths/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
