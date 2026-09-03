import Button from "../../reuseables/Buttons/buttonProps";
// import { Play, MoveRight } from "lucide-react";
import "./hero.css";
import voc from "../../assets/images/voc.jfif"

function Hero() {
  return (
    <section>
      <div className="section">
        <p className="heroTop">Practical skills for real opportunities</p>
        <div className="heroHeader">
          <h1 className="heroMain">Learn Skills.</h1>
          <h1 className="heroMain2">
            Build Your <span> Future. </span>
          </h1>
        </div>
        <p className="heroParag">
          Craftora connects learners with experienced instructors <br />teaching practical vocational skills - so you can learn 
          <br />a trade, grow your confidence and open new doors.
        </p>

        <div className="buttons">
          <Button variant="primary" className="left">Start learning</Button>
          <Button variant="secondary" className="right">Explore courses</Button>
        </div>

        <hr className="sectionLine"/>

        <div className="counts">
          <div className="content">
            <p className="contentTop">25+</p>
            <p className="contBtm">Hands-on skills</p>
          </div>

          <div className="content">
            <p className="contentTop">120+</p>
            <p className="contBtm">Verified instructors</p>
          </div>

          <div className="content">
            <p className="contentTop">Learn</p>
            <p className="contBtm">At your own pace</p>
          </div>
        </div>
      </div>
      
      <div className="sectionRight">
        <img src={voc} alt="heroImg" />
      </div>
      
    </section>
  );
}

export default Hero;
