import SignUp from "../../components/auth/SignupForm/signUp"
import LoginForm from "../../components/auth/LoginForm/loginForm";
function AuthPage(){
    return(
        <div className="auth">
            <SignUp/>
            {/* <LoginForm/> */}
        </div>
    )
}
export default AuthPage;