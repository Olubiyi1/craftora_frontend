import SkillsProps from "../../reuseables/SkillsCard/skillsCardProps";
import { Compass, Users, Wrench, Rocket } from "lucide-react";
import "./howItWorks.css";

function HowItWorks() {
  return (
    <div className="how">
      <div className="skillsTop">
        <p className="head">HOW IT WORKS</p>
        <p className="title">A simple path from learning to doing</p>
        <p className="descrpt">
         Four clear steps take you from curiosity to capability - no guesswork, just practical progress.
        </p>
      </div>

      <div className="works">
        <SkillsProps className="hIw">
          <p className="hT">01</p>
          <div className="img">
            <Compass />
          </div>
          <p className="hD">Discover a Skill</p>
          <p className="hP">
            Explore vocational skills and find the path that fits your goals and
            interests.
          </p>
        </SkillsProps>
        <SkillsProps className="hIw">
          <p className="hT">02</p>
          <div className="img">
            <Users />
          </div>
          <p className="hD">Learn from an Instructor</p>
          <p className="hP">
            Follow structured lessons taught by experienced, verified
            instructors.
          </p>
        </SkillsProps>
        <SkillsProps className="hIw">
          <p className="hT">03</p>
          <div className="img">
            <Wrench />
          </div>
          <p className="hD">Practise Your Skills</p>
          <p className="hP">
            Apply what you learn through guided, hands-on practice at your own
            pace.
          </p>
        </SkillsProps>
        <SkillsProps className="hIw">
          <p className="hT">04</p>
          <div className="img">
            <Rocket />
          </div>
          <p className="hD">Build Opportunities</p>
          <p className="hP">
            Grow real, usable expertise you can turn into work and new
            opportunities.
          </p>
        </SkillsProps>
      </div>
    </div>
  );
}

export default HowItWorks;
