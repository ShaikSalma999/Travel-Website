import React from 'react'
import "./Style.css";

export default function HomePage({users}) {
  return (
    <div className ="home-container">
      <h2><u>Employee Details</u></h2>
      <div className ="card-container">{users.map((person, ind)=>(
        <div className = "card" key ={person.id}>
        <h2>Name : {person.name}</h2>
        <p><b>Age : </b>{person.age}</p>
        <p><b>Role : </b>{person.role}</p>
        <p><b>Location : </b>{person.location}</p>
        <p><b>Skills : </b>{person.skills}</p>
        </div>
      ))}
      </div>
    </div>
  );
}
