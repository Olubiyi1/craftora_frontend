import Button from "../../reuseables/Buttons/buttonProps";
import "./header.css";
import { Wrench } from "lucide-react";
function Header() {
  return (
    <div className="header">
      <div className="mainHeader">
        <a href="/">
          <p>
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
          <Button variant="primary" className="btnLeft">
            Sign in
          </Button>
          <Button variant="secondary" className="btnRight">
            Get started
          </Button>
        </div>
      </div>
      <hr className="headerHr" />
    </div>
  );
}

export default Header;
