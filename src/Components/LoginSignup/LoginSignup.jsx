import React, { useState } from 'react'
import './LoginSignup.css'

const LoginSignup = () => {

  const [action, setAction] = useState("Sign Up")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert("All fields are required")
      return
    }

    const userData = {
      name,
      email,
      password
    }

    localStorage.setItem("user", JSON.stringify(userData))
    alert("Signup successful!")
    setAction("Login")

    setName("")
    setEmail("")
    setPassword("")
  }


  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"))

    if (!savedUser) {
      alert("No user found, please signup first")
      return
    }

    if (email === savedUser.email && password === savedUser.password) {
      alert("Login successful!")
    } else {
      alert("Invalid email or password")
    }

    setEmail("")
    setPassword("")
  }

  return (
    <div className='container'>
      <div className='header'>
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">

        {action === "Login" ? null : (
          <div className="input">
            <input
              type="text"
              placeholder='Enter your name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="input">
          <input
            type="email"
            placeholder='Enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input">
          <input
            type="password"
            placeholder='Enter your password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

      </div>
{action === "Sign Up" && (
  <p className="switch-text">
    Already have an account?
    <span
      className="switch-link"
      onClick={() => setAction("Login")}
    >
      Login
    </span>
  </p>
)}

      <div className="submit-container">
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={handleSignup}
        >
          Sign up
        </div>


        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={handleLogin}
        >
          Login
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
