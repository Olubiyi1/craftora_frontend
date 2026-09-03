import "./signUp.css";
import { Wrench } from "lucide-react";
import Button from "../../reuseables/Buttons/buttonProps";
import tailor from "../../assets/images/tailor.png";
import { Link } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";
import { MailWarning } from "lucide-react";


function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true)
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/forgot-password",
        {email},
      );
      setSuccess(response.data.message);
      setError("")
      console.log(response.data.message);
       setEmail("");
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
          <div className="forgotP">
            <MailWarning size={50}/>
            <h2>Reset your password</h2>
            <p className="fpT">If the account exists, we will email you instructions to <br /> reset the password.</p>
          </div>
          
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            required
            placeholder="Enter your email"
            disabled={loading}
            onChange={(e)=>{
                setEmail(e.target.value)

            }}
          />
        
          <Button className="signUpBtn" variant="primary" type="submit">
            {loading ? "Sending..." : "Send reset link"}
            
          </Button>
          {success && <p className="successResponse">{success}</p>}
          {error && <p className="errorResponse">{error}</p>}    
          <p className="fpLogin">Return to <Link to={"/auth/login"}> <span>Sign in</span></Link></p>
                
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
