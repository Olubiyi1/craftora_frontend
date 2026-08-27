import SkillProps from "../../reuseables/SkillsCard/skillsCardProps";
import { Scissors,Footprints,Sparkles ,Hammer,ChefHat,Plug} from "lucide-react";

import "./skills.css";
function SkillsCard() {
  return (
    <div className="skills">
      <div className="skillsTop">
        <p className="head">EXPLORE SKILLS</p>
        <p className="title">Popular vocational skills</p>
        <p className="desc">
          Browse practical skill areas taught by people who do the work every
          day. Pick <br /> a path and start building real, usable expertise.
        </p>
      </div>

      <div className="skills_cards">
        
        <div className="skillsCardsTop">
          <SkillProps>
            <div className="img"><Scissors/></div>
            <p className="skillsTitle">Fashion & Tailoring</p>
            <p className="skillDesc">
              Pattern making, sewing and garment 
              finishing for everyday and custom wear.
            </p>
          </SkillProps>
          <SkillProps>
            <div className="img"><Footprints/></div>
            <p className="skillsTitle">Shoemaking</p>
            <p className="skillDesc">
              Craft, repair and finish footwear using 
              traditional and modern techniques..
            </p>
          </SkillProps>
          <SkillProps>
            <div className="img"><Sparkles/></div>
            <p className="skillsTitle">Hairdressing & Beauty</p>
            <p className="skillDesc">
              Braiding, styling, skincare and salon 
              fundamentals from working pros.
            </p>
          </SkillProps>
        </div>

        <div className="skillsCardsBtm">
          <SkillProps>
            <div className="img"><Hammer/></div>
            <p className="skillsTitle">Carpentry</p>
            <p className="skillDesc">
              Measuring, joinery and furniture basics with
              hands-on woodworking projects.
            </p>
          </SkillProps>
          <SkillProps>
            <div className="img"><ChefHat/></div>
            <p className="skillsTitle">Catering</p>
            <p className="skillDesc">
              Cooking, plating and small-scale food 
              business skills you can build on.
            </p>
          </SkillProps>
          <SkillProps>
            <div className="img"><Plug/></div>
            <p className="skillsTitle">Electrical Installation</p>
            <p className="skillDesc">
              Safe wiring, installations and practical 
              electrical troubleshooting.
            </p>
          </SkillProps>
        </div>
      </div>
    </div>
  );
}

export default SkillsCard;
