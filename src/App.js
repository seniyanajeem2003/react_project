import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterPage from "./components/auth/RegisterPage";
import LoginPage from "./components/auth/LoginPage";
import MedicineList from "./components/MedicineList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/medicines" element={<MedicineList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
