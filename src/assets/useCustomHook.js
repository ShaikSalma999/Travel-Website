//import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios";
import "./CustomHook.css"

  function useCustomHook(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        //setLoading(true);
        const response = await axios.get(url);
        setData(response.data)

        //if (!response.ok) {
          //throw new Error("Failed to fetch data");
        //}

        //const result = await response.json();
        //setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { data, loading, error };
}
export default useCustomHook;