import axios from "axios";
import "./signUp.css";
import { Wrench } from "lucide-react";
import Button from "../../reuseables/Buttons/buttonProps";
import tailor from "../../assets/images/tailor.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface SignUpData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

function SignUp() {
  const [formData, setFormData] = useState<SignUpData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        formData
      );

      setSuccess(response.data.message);

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      });

      setConfirmPassword("");

      setTimeout(() => {
        navigate("/auth/login");
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message;

        if (status === 503) {
          setError(
            "Email verification service is temporarily unavailable. Please try again."
          );
        } else {
          setError(message || "Registration failed");
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="signUp">
      <div className="leftSignUp">
        <Link to="/">
          <div className="logo">
            <div className="img">
              <Wrench />
            </div>
            <p>Craftora</p>
          </div>
        </Link>

        <h1 className="sT">
          Start learning skills that <br />
          can open new opportunities.
        </h1>

        <p>
          Craftora connects you with experienced instructors teaching
          practical, hands-on skills - from tailoring and carpentry to
          catering and digital trades. Learn at your pace and build a future
          you can be proud of.
        </p>

        <img src={tailor} alt="img" />

        <p>Join thousands of learners building real-world skills.</p>
      </div>

      <div className="rightSignUp">
        <form onSubmit={handleSubmit}>
          <div className="formTop">
            <h2 className="fT">Create your account</h2>

            <p className="fP">
              Join Craftora and start learning practical skills.
            </p>
          </div>

          <label htmlFor="fName">First name</label>
          <input
            type="text"
            name="fName"
            id="fName"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({
                ...formData,
                firstName: e.target.value,
              })
            }
          />

          <label htmlFor="lName">Last name</label>
          <input
            type="text"
            name="lName"
            id="lName"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({
                ...formData,
                lastName: e.target.value,
              })
            }
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({
                ...formData,
                password: e.target.value,
              })
            }
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <Button type="submit" className="signUpBtn" variant="primary">
            Create Account
          </Button>

          {success && <p className="successResponse">{success}</p>}

          {error && <p className="errorResponse">{error}</p>}

          <p className="ff">
            Already have an account?{" "}
            <Link to="/auth/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;

