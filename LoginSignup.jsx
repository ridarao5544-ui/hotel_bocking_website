import { useState } from "react";
import axios from "axios";


function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true); 

  const [formData,setFormData]=useState({ //for ....
    name:"",
    email:"",
    password:"",
  })
  const handleChange=(e)=>{
    const {name,value}=e.target;
    setFormData({...formData,[name]:value})
  };
  const handleSubmit= async (e)=>{
    e.preventDefault();

  try{
    if(isLogin){
      const response=await axios.post(
         "http://localhost:3000/api/user/login",
        {
          email:formData.email,
          password:formData.password,
        }
      );
      alert("login successful");
      console.log(response.data);
    }else{
      const response =await axios.post(
          "http://localhost:3000/api/user/signup",
          formData
      );
      alert("signup successfully");
      console.log(response.data);
    }
    setFormData({
      name:"",
      email:"",
      password:"",
    });
  }catch(error){
    console.error(error.response?.data||error.message);
    alert("something went wrong") //....backend
  }
    };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>


        <form onSubmit={handleSubmit}>

  {!isLogin && (
    <input
      type="text"
      name="name"
      placeholder="Full Name"
      value={formData.name}
      onChange={handleChange}
      required
    />
  )}

  <input
    type="email"
    name="email"
    placeholder="Email"
    value={formData.email}
    onChange={handleChange}
    required
  />

  <input
    type="password"
    name="password"
    placeholder="Password"
    value={formData.password}
    onChange={handleChange}
    required
  />

  <button type="submit">
    {isLogin ? "Login" : "Sign Up"}
  </button>

</form>
        <p className="switch-text">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setIsLogin(false)}>Sign up</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default LoginSignup;