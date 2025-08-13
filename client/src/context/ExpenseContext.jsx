// context/ExpenseContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthConetxt';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;
  const {token} = useContext(AuthContext);

  const fetchExpenses = async () => {

    const res = await axios.get(`${API_URL}/expense`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setExpenses(res.data);
  };


  useEffect(() => {
    if(token){
    fetchExpenses();
    }
  }, [token]);

  return (
    <ExpenseContext.Provider value={{ expenses, setExpenses,fetchExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
};
