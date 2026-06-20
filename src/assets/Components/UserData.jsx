import React,{useState, useEffect} from 'react'

import useCustomHook from '../useCustomHook';


export default function UserData() {
 const{
    data,
    loading,
    error
 }=useCustomHook("https://jsonplaceholder.typicode.com/users")
  if (loading) return <p>Loading ...!</p>;
  if (error) return <p>{error}</p>;
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Website</th>
          </tr>
        </thead>

        <tbody>
          {data.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
