import { createBrowserRouter } from "react-router-dom";
import HomePage from "./components/HomePage";
import RegisterPage from "./components/auth/RegisterPage";
import LoginPage from "./components/auth/LoginPage";
import MedicineList from "./components/MedicineList";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },       
  { path: "/register", element: <RegisterPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/medicines", element: <MedicineList /> },
]);

export default router;

