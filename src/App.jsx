import { Routes, Route } from "react-router-dom";
import  Prezentare from "./prezentare/prezentare";
import Samerica  from "./samerica/samerica";
import  Namerica  from "./namerica/namerica";
import  Europa  from "./europa/europa";
import  Australia  from "./australia/australia";
import  Asia  from "./asia/asia";
import  Africa  from "./africa/africa";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Prezentare />} />
      <Route path="/prezentare" element={<Prezentare />} />
      <Route path="/samerica" element={<Samerica />} />
      <Route path="/namerica" element={<Namerica />} />
      <Route path="/europa" element={<Europa />} />
      <Route path="/australia" element={<Australia />} />
      <Route path="/asia" element={<Asia />} />
      <Route path="/africa" element={<Africa/>} />
    </Routes>
  );
}

export default App;