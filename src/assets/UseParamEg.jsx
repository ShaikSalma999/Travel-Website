import React from "react"
import {Link} from "react-router-dom";
//import "./UseParam.css"

export default function UseParamEg() {
    const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@gmail.com",
      phone: "9876543210",
      address: "Street 10",
      city: "New York",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@gmail.com",
      phone: "9876543211",
      address: "Street 20",
      city: "Los Angeles",
    },
    {
      id: 3,
      name: "Michael Johnson",
      email: "michael@gmail.com",
      phone: "9876543212",
      address: "Street 30",
      city: "Chicago",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily@gmail.com",
      phone: "9876543213",
      address: "Street 40",
      city: "Houston",
    },
  ];
  return (
    <div className="container">
      <h1>User List</h1>

      <div className="user-list">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`/user/${user.id}`}
            className="user-card"
          >
            {user.name}
          </Link>
        ))}
      </div>
    </div>
  )
}
