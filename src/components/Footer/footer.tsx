import "./footer.css"
import { Wrench,Share2,Send,AtSign,Globe } from "lucide-react";
function Footer() {
  return (
    <div className="footer">
        <div className="f1">
            <div className="fT">
                <a href="">
                    <div className="img"><Wrench color="white" /></div>
                    <p>Craftora</p>
                </a>
                
            </div>
            <p className="ftp">A vocational learning platform <br />making practical skills more <br /> accessible. </p>
            <div className="icons">
                <Share2 size={20} className="icon"/>
                <Send size={20} className="icon"/>
                <AtSign size={20} className="icon"/>
                <Globe size={20} className="icon"/>
            </div>

            <div className="smallFooter">
        <p className="sFt">© 2026 Craftora. All rights reserved.</p>
        
        </div>
        </div>
        

        <div className="f1">
            <p className="fh">PLATFORM</p>

            <div className="fL">
                <p>Courses</p>
                <p>How It Works</p>
                <p>Instructors</p>
                <p>Pricing</p>
            </div>
        </div>

        <div className="f1">
            <p className="fh">COMPANY</p>

            <div className="fL">
                <p>About</p>
                <p>Careers</p>
                <p>Blog</p>
                <p>Contact</p>
            </div>
            
        </div>
        <div className="f1">
            <p className="fh">SUPPORT</p>

            <div className="fL">
                <p>Help Center</p>
                <p>Community</p>
                <p>Privacy</p>
                <p>Terms</p>
            </div>
            
        </div>
        
    </div>
  );
}

export default Footer;
