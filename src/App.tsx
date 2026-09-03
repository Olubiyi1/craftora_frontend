import "./App.css";
import Homepage from "./pages/Homepage/home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./components/auth/loginForm";
import SignUp from "./components/auth/signUp";
import ForgotPassword from "./components/auth/forgotPassword";
import ResetPassword from "./components/auth/resetPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/auth/login" element={<LoginForm/>}/>
        <Route path="/auth/signup" element={<SignUp/>}/>
        <Route path="/auth/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/auth/reset-password/:token" element={<ResetPassword/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;