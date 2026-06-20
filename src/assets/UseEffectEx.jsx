import React, {useState, useEffect} from 'react'
import "./UseEffectEx.css";

export default function UseEffectEx() {
    const [users,setUsers] = useState([]);
    useEffect(()=>{
        fetch("http://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>setUsers(data))
        .catch((error)=>console.log(error));
    },[])
  return (
    <div className="container">
    <h1>User Data Table</h1>
    <table>
        <thead>
            <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Website</th>
            </tr>
        </thead>
        <tbody>
            {users.map((user,ind)=>(
                <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.website}</td>
                </tr>
            )
            )}
        </tbody>
    </table> 
    </div>
  )
}

