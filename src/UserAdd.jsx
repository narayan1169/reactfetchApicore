import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function UserAdd() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')

   const url = "http://localhost:5167/api/employees";
 
 
 
  const navigate = useNavigate();
   useEffect(()=>{
          getUserData()
      },[])
      const getUserData=async()=>{
         
     
      let response = await fetch(url);
      response  =await response.json();
  
      setName(response.name)
      setEmail(response.email)
      setAge(response.age)
  
      }




  const createUser = async () => {
    console.log(name, age, email);
    // const url = "http://localhost:5167/api/employees";
    let response = await fetch(url, {
      method: 'Post',
   headers: {
    "Content-Type": "application/json"
  },
      body: JSON.stringify({ name, age , email})
    });
    response = await response.json();
    if (response) {
      alert("new user added")
       navigate('/');
    }


  }
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add New User</h1>
      <input type="text"
        onChange={(event) => setName(event.target.value)} placeholder="enter name" />
      <br /><br />
      <input type="text"
        onChange={(event) => setAge(event.target.value)}
        placeholder="enter age" />
      <br /><br />
      <input type="text"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="enter email" />
      <br /><br />
      <button onClick={createUser} >Add User</button>
    </div>
  )
}

export default UserAdd