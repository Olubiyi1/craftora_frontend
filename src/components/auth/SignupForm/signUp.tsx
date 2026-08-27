import "./signUp.css"
import { Wrench } from "lucide-react"
import Button from "../../../reuseables/Buttons/buttonProps"
import tailor from "../../../assets/images/tailor.png"
import { useState } from "react"


interface SignUpData{
    firstName:string,
    lastName:string,
    email:string,
    password:string
}
function SignUp(){

    const [formData, setFormData] =useState<SignUpData>({
        firstName:"",
        lastName:"",
        email:"",
        password:""
    })

    const [confirmPassword,setConfirmPassword]=useState("")

    const handleSubmit=(e:React.SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(formData.password !== confirmPassword){
            console.log("password doesn't match");
            return;
        }

        console.log(formData);
        
    }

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
                

                <form onSubmit={handleSubmit}>
                    <div className="formTop">
                        <h2 className="fT">Create your account</h2>
                    <p className="fP">Join Craftora and start learning practical skills.</p>
                    </div>
                    
                    <label htmlFor="fName">First name</label>
                    <input type="text" name="fName" id="fName" value={formData.firstName} onChange={(e)=>{
                        setFormData({
                            ...formData,firstName:e.target.value
                        })
                    }}/>
                    <label htmlFor="lName">Last name</label>
                    <input type="text" name="lName" id="lName"  value={formData.lastName} onChange={(e)=>{
                        setFormData({
                            ...formData,lastName:e.target.value
                        })
                    }}/>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={(e)=>{
                        setFormData({
                            ...formData,email:e.target.value
                        })
                    }} />
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" value={formData.password} onChange={(e)=>{
                        setFormData({
                            ...formData,password:e.target.value
                        })
                        
                    }}/>
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input type="password" name="confirmPassword" id="confirmPassword" value={confirmPassword} onChange={(e)=>{
                        setConfirmPassword(e.target.value)
                    }} />
                    <Button type="submit" className="signUpBtn" variant="primary" >Create Account</Button>
                    <p className="ff">Already have an account? <a href="">Sign in</a></p>
                </form>

            </div>
        </div>
    )
}

export default  SignUp