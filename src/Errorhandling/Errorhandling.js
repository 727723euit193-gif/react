import React, { useState } from 'react'

const ErrorHandling = () => {
    const mailregex = " /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/";
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [email, setemail] = useState("")

    const [usererror, setusererror] = useState(false)
    const [passerror, setpasserror] = useState(false)
    const [emailerr, setemailerr] = useState(false)

    const handleuser = (e) =>{
setusername(e.target.value)
    }
    const handlepass  = (e)=>{
setpassword(e.target.value)
    }
    const handlemail = (e) =>{
        setemail(e.target.value)
    }
    const handlesubmit = (e) =>{
        e.preventDefault();
if (username === "" && password === "" && email === ""){
    alert("Input fields cannot be empty!!!")
}
else if(username.length < 6){
setusererror(!usererror)
}
else if (password.length < 9 ){
    setpasserror(!passerror)
}
else if (mailregex.test(email)){
    setemailerr(!emailerr)
}
    }
  return (
    <div>
        <center>
        <h1>ErrorHandling</h1>

        <form>
            <label>UserName :</label>
            <input onChange={handleuser}></input><br></br>
           {usererror && <p>Username atleast 6 character</p>}
            <label>Password :</label>
            <input onChange={handlepass}></input><br></br>
            {passerror && <p>Password atleast 9 character</p>}
            <label>Email</label>
            <input onChange={handlemail}></input><br></br>
            {emailerr && <p>invalid email!!</p>}
            <button onClick={handlesubmit}>Login</button>
        </form>
        </center>
    </div>
  )
}

export default ErrorHandling