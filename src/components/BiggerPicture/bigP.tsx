import "./bigP.css"
import SkillsProps from "../../reuseables/SkillsCard/skillsCardProps"
import { Briefcase, Handshake,Building2,LifeBuoy,ArrowRight,Sprout} from "lucide-react"
function BigPicture(){
    return(
        <div className="bigP">
            <div className="bHeader">
                <p className="bTop">THE BIGGER PICTURE</p>
                <p className="bHead">From learning to real opportunities</p>
                <p className="bPara">Craftora starts with learning - but the journey doesn't stop there. As you <br />grow your skills, we're building pathways to connect you with the wider</p>
            </div>

            <div className="btnsP">
               <p>Learning</p>
               <ArrowRight className="arrow"/>
               <p>Practicing</p>
               <ArrowRight className="arrow"/>
               <p>Building skills</p>
               <ArrowRight className="arrow"/>
               <p>Opportunities</p>
            </div>

            <div className="bigCards">
                <SkillsProps className="bCards">
                    <div className="img"><Briefcase/></div>
                    <p className="bTop">Internships</p>
                    <p className="pPara">Gain experience with hands-on placements.</p>
                </SkillsProps>
                <SkillsProps className="bCards">
                    <div className="img"><Handshake/></div>
                    <p className="bTop">Apprenticeships</p>
                    <p className="pPara">Learn on the job alongside seasoned makers.</p>
                </SkillsProps>
                <SkillsProps className="bCards">
                    <div className="img"><Building2/></div>
                    <p className="bTop">Businesses</p>
                    <p className="pPara">Connect with businesses looking for skilled talent.</p>
                </SkillsProps>
                <SkillsProps className="bCards">
                    <div className="img"><LifeBuoy/></div>
                    <p className="bTop">Real-world work</p>
                    <p className="pPara">Turn your skills into genuine opportunities.</p>
                </SkillsProps>
            </div>

            <div className="bFooter">
                <Sprout/>
                <p className="pFoot">Coming as part of Craftora's future vision</p>
            </div>
        </div>
    )
}

export default BigPicture