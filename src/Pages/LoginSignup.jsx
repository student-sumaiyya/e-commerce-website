import './CSS/LoginSignup.css'


const LoginSignup =()=>{
  return(
    <div className="login">
      <div className="login-container">
        <h1>Sign Up</h1>
        <div className="login-input">
          <input type="text" placeholder="Your Name" />
          <input type="email"placeholder="Email Address" />
          <input type="Password" placeholder="Password" />
          <button>Continue</button>
        </div>
        
        <p className="loginsignup-login">
          Already have an account ? <span>Login here</span>
        </p>
        <div className="login-agree">
          <input type="checkbox" name="" id=""/>
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
};
export default LoginSignup