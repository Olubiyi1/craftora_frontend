import Header from "../../components/Header/header";
import Hero from "../../components/Hero/hero";
import SkillsCard from "../../components/Skills/skills";
import HowItWorks from "../../components/HowItWorks/howItWorks";
import WhyCraftora from "../../components/WhyCarftora/whyCraftora";
import BigPicture from "../../components/BiggerPicture/bigP";

function Homepage(){
    return(
        <div className="homepage">
            <Header/>
            <Hero/>
            <SkillsCard/>
            <HowItWorks/>
            <WhyCraftora/>
            <BigPicture/>

        </div>
    )
}

export default Homepage;