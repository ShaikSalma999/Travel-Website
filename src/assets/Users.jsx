import React from 'react'
import { useSearchParams } from 'react-router-dom';
import "./Users.css"

export default function Users() {
     const [searchParams, setSearchParams] = useSearchParams();

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@gmail.com",
      city: "New York",
      role: "Developer",
    },
    {
      id: 2,
      name: "Alice Smith",
      email: "alice@gmail.com",
      city: "Chicago",
      role: "Designer",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael@gmail.com",
      city: "Dallas",
      role: "Manager",
    },
    {
      id: 4,
      name: "Emma Wilson",
      email: "emma@gmail.com",
      city: "Seattle",
      role: "Tester",
    },
    {
      id: 5,
      name: "David Lee",
      email: "david@gmail.com",
      city: "Boston",
      role: "Developer",
    },
    {
      id: 6,
      name: "Sophia Taylor",
      email: "sophia@gmail.com",
      city: "Denver",
      role: "Designer",
    },
    {
      id: 7,
      name: "James White",
      email: "james@gmail.com",
      city: "Austin",
      role: "Manager",
    },
    {
      id: 8,
      name: "Olivia Harris",
      email: "olivia@gmail.com",
      city: "Phoenix",
      role: "Tester",
    },
    {
      id: 9,
      name: "William Martin",
      email: "william@gmail.com",
      city: "Atlanta",
      role: "Developer",
    },
    {
      id: 10,
      name: "Ava Clark",
      email: "ava@gmail.com",
      city: "Miami",
      role: "Designer",
    },
    {
      id: 11,
      name: "Benjamin Lewis",
      email: "ben@gmail.com",
      city: "Houston",
      role: "Manager",
    },
    {
      id: 12,
      name: "Mia Walker",
      email: "mia@gmail.com",
      city: "San Diego",
      role: "Tester",
    },
    {
      id: 13,
      name: "Lucas Hall",
      email: "lucas@gmail.com",
      city: "Portland",
      role: "Developer",
    },
    {
      id: 14,
      name: "Charlotte Allen",
      email: "charlotte@gmail.com",
      city: "Detroit",
      role: "Designer",
    },
    {
      id: 15,
      name: "Henry Young",
      email: "henry@gmail.com",
      city: "Las Vegas",
      role: "Manager",
    },
    {
      id: 16,
      name: "Amelia King",
      email: "amelia@gmail.com",
      city: "Orlando",
      role: "Tester",
    },
    {
      id: 17,
      name: "Daniel Scott",
      email: "daniel@gmail.com",
      city: "Nashville",
      role: "Developer",
    },
    {
      id: 18,
      name: "Evelyn Green",
      email: "evelyn@gmail.com",
      city: "San Jose",
      role: "Designer",
    },
    {
      id: 19,
      name: "Matthew Adams",
      email: "matthew@gmail.com",
      city: "Columbus",
      role: "Manager",
    },
    {
      id: 20,
      name: "Harper Baker",
      email: "harper@gmail.com",
      city: "Charlotte",
      role: "Tester",
    },
  ];

  const itemsPerPage = 5;

  const currentPage = Number(searchParams.get("page")) || 1;

  const totalPages = Math.ceil(users.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentUsers = users.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const previousPage = () => {
    if (currentPage > 1) {
      setSearchParams({ page: currentPage - 1 });
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setSearchParams({ page: currentPage + 1 });
    }
  };

  return (
    <div className ="container">
      <h1>User Pagination</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {currentUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.city}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={previousPage}
          disabled={currentPage === 1}
        >
          Previous Page
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Next Page
        </button>
      </div>
    </div>
  )
}
