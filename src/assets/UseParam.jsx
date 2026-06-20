import react from "react";
import { useParams, Link} from "react-router-dom";
import UseParamEg from "./UseParamEg";
import "./UseParam.css"

export default function UseParam() {
    
  const { id } = useParams();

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
      city: "Chicago",
    },
    {
      id: 3,
      name: "Michael Johnson",
      email: "michael@gmail.com",
      phone: "9876543212",
      address: "Street 30",
      city: "Los Angeles",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily@gmail.com",
      phone: "9876543213",
      address: "Street 40",
      city: "Houston",
    },
    {
      id: 5,
      name: "David Wilson",
      email: "david@gmail.com",
      phone: "9876543214",
      address: "Street 50",
      city: "Phoenix",
    },
  ];

  const selectedUser = users.find(
    (user) => user.id === Number(id)
  );

  if (!selectedUser) {
    return (
      <div className="container">
        <h2>User Not Found</h2>
      </div>
    );
  }

  return (
    <div className ="container">
      <div className="details-card">
        <h1>User Details</h1>

        <p>
          <strong>Name:</strong> {selectedUser.name}
        </p>

        <p>
          <strong>Email:</strong> {selectedUser.email}
        </p>

        <p>
          <strong>Phone:</strong> {selectedUser.phone}
        </p>

        <p>
          <strong>Address:</strong> {selectedUser.address}
        </p>

        <p>
          <strong>City:</strong> {selectedUser.city}
        </p>

        <Link to="/" className="back-btn">
          Back to Users
        </Link>
      </div>
    </div>
  )
}
