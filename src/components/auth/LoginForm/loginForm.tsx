import "../SignupForm/signUp.css"
import { Wrench } from "lucide-react"
import Button from "../../../reuseables/Buttons/buttonProps"
import tailor from "../../../assets/images/tailor.png"

function LoginForm(){
    return(
        <div className="signUp">
            <div className="leftSignUp">
                <div className="logo">
                    <div className="img"><Wrench/></div>
                    <p>Craftora</p>
                </div>
                
                <h1 className="sT">Start learning skills that <br /> can open new opportunities.</h1>
                <p>Craftora connects you with experienced instructors
                    teaching practical, hands-on skills - from tailoring and 
                    carpentry to catering and digital trades. Learn at your pace
                    and build a future you can be proud of.
                </p>
                <img src={tailor} alt="img" />
                <p>Join thousands of learners building real-world skills.</p>
            </div>
            <div className="rightSignUp">
                

                <form action="">
                    <div className="formTop">
                        <h2 className="fT">Log in to Craftora</h2>
                    </div>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" />
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" />
                    <Button className="signUpBtn" variant="primary">Log in</Button>
                    <p className="ff">Don't have an account? <a href="">Register</a></p>
                </form>

            </div>
        </div>
    )
}

export default  LoginForm;