import "./whyCraftora.css";
import {
  Wrench,
  UserShield,
  Clock,
  NotebookPen,
  BriefcaseBusiness,
} from "lucide-react";
import furniture from "../../assets/images/furniture.jfif";

function WhyCraftora() {
  return (
    <div className="whyCraft">
        <div className="whyImg">
            <img src={furniture} alt="" className="whyImg" />
        </div>

        <div className="allLeft">
            
                <div className="whyTop">
                     <p className="head">WHY CRAFTORA </p>
                <p className="title">
                    Built for learners who <br />want real, usable skills
                </p>
                <p className="desc">
                    Everything on Craftora is designed to help you learn something <br />
                    practical and carry it into the real world with confidence.
                </p>
                </div>
               
            
        
                <div className="whyLeft">
                    <div className="img"><Wrench /></div>

                    <div className="text">
                        <p className="whyTiltle">Learn practical skills</p>
                        <p className="whyPara">
                            Focus on hands-on abilities you can actually use, not just
                            theory.
                        </p>
                    </div>
                </div>

                <div className="whyLeft">
                    <div className="img"><UserShield /></div>
                    <div className="text">
                         <p className="whyTiltle">Experienced instructors</p>
                            <p className="whyPara">
                            Learn from verified professionals who work in the craft every
                            day.
                        </p>
                    </div>
                </div>

                <div className="whyLeft">
                    <div className="img"><Clock /></div>

                    <div className="text">
                        <p className="whyTiltle">Learn at your own pace</p>
                        <p className="whyPara">
                            Flexible lessons that fit around your schedule and your life.
                        </p>
                    </div>
                </div>

                <div className="whyLeft">
                    <div className="img"><NotebookPen /></div>

                    <div className="text">
                        <p className="whyTiltle">Structured learning</p>
                        <p className="whyPara">
                            Clear, step-by-step courses so you always know what comes next.
                        </p>
                    </div>
                </div>

                <div className="whyLeft">
                    <div className="img"><BriefcaseBusiness /></div>
                    <div className="text">
                        <p className="whyTiltle">Skills for real opportunities</p>
                        <p className="whyPara">
                            Build capabilities that prepare you for real-world work and
                            growth.
                        </p>
                    </div>
                </div>
            
        </div>
    </div>
  );
}

export default WhyCraftora;
