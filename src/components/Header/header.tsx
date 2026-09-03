import Button from "../../reuseables/Buttons/buttonProps";
import { useNavigate } from "react-router-dom";
import "./header.css";
import { Wrench } from "lucide-react";




function Header() {
  const navigate = useNavigate()
  return (
    <div className="header">
      <div className="mainHeader">
        <a href="/">
          <p className="headerLogo">
            <Wrench />
            Craftora
          </p>
        </a>

        <div className="links">
          <a href="">Home</a>
          <a href="">Courses</a>
          <a href="">How it works</a>
          <a href="">About</a>
        </div>

        <div className="headerButtons">
          <Button variant="primary" className="btnLeft" onClick={()=>{navigate("/auth/login")}}>
            Sign in
          </Button>
          <Button variant="secondary" className="btnRight" onClick={()=>{navigate("auth/signup")}}>
            Get started
          </Button>
        </div>
      </div>
      <hr className="headerHr" />
    </div>
  );
}

export default Header;
