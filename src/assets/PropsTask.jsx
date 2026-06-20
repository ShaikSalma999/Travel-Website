import React from "react";
import "./PropsTask.css";

export default function PropsTask(props) {
  return (
    <div className="card">
        <h2>Name :{props.name}</h2>
        <p><b>Age :</b>{props.age}</p>
        <p><b>Role</b>:{props.role}</p>
        <p><b>Location</b>:{props.location}</p>
        <p><b>Skills</b>:{props.skills}</p>
    </div>
  );
}
