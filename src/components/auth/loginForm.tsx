import "./signUp.css";
import { Wrench } from "lucide-react";
import Button from "../../reuseables/Buttons/buttonProps";
import tailor from "../../assets/images/tailor.png";
import { Link } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

interface LoginData {
  email: string;
  password: string;
}

function LoginForm() {
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const[loading,setLoading]=useState(false)

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true)
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        formData,
      );
     
      setSuccess(response.data.message);
      setError("")
      console.log(response.data);
       setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message);
        setSuccess("");
        console.log(error.response?.data);
        console.log(error.response?.status);
      } else {
        console.log(error);
      }
    }finally{
        setLoading(false)
    }
  };

  return (
    <div className="signUp">
      <div className="leftSignUp">
        <Link to={"/"}>
          <div className="logo">
            <div className="img">
              <Wrench />
            </div>
            <p>Craftora</p>
          </div>
        </Link>

        <h1 className="sT">
          Start learning skills that <br /> can open new opportunities.
        </h1>
        <p>
          Craftora connects you with experienced instructors teaching practical,
          hands-on skills - from tailoring and carpentry to catering and digital
          trades. Learn at your pace and build a future you can be proud of.
        </p>
        <img src={tailor} alt="img" />
        <p>Join thousands of learners building real-world skills.</p>
      </div>
      <div className="rightSignUp">
        <form onSubmit={handleSubmit}>
          <div className="formTop">
            <h2 className="fT">Log in to Craftora</h2>
          </div>

          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            required
            onChange={(e) => {
              setFormData({
                ...formData,
                email: e.target.value,
              });
            }}
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            required
            onChange={(e) => {
              setFormData({
                ...formData,
                password: e.target.value,
              });
              
            }}
          />
          <Button className="signUpBtn" variant="primary" type="submit">
            {loading ? "signing in..." :"Login"}
          </Button>
          {error && <p className="errorResponse">{error}</p>}
           <p className="fp">
            <Link to={"/auth/forgot-password"}>Forgot your password? </Link>
          </p>
          
          <p className="ff">
            Don't have an account? <Link to={"/auth/signup"}>Register </Link>
          </p>
          
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
