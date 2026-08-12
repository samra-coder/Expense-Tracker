import "./App.css";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList"
//import { useState, useEffect } from "react";


function App() {
  
  return (
   
    <div>
      <div className="app container">
        <h2> 💳 Expense Tracker</h2>
        <ExpenseForm/>
        <h3 className='total'>Total Expense : Rs. 3000</h3>  
      <ExpenseList/>
    </div>
    </div>
   
  )
}

export default App
