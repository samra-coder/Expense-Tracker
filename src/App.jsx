import "./App.css";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList"
import { useState, useEffect } from "react";

function App() {

  const [expenses, setExpenses]=useState(()=>{
    const savedata=localStorage.getItem("expenses")
    return savedata? JSON.parse(savedata) : []
  })


  const AddExpense=(expense)=>{
  setExpenses((prev) => [...prev,expense])
}

useEffect(()=>{
  localStorage.setItem("expenses",JSON.stringify(expenses))
},[expenses])

  const deleteExpense=(id)=>{
    const updatedExpenses=expenses.filter((expense)=> expense.id !== id);
    setExpenses(updatedExpenses);
  }

  const totalExpense=expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
   
    <div>
      <div className="app container">
        <h2> 💳 Expense Tracker</h2>
        <ExpenseForm onAddExpense={AddExpense}/>
        <h3 className='total'>Total Expense : Rs. {totalExpense.toFixed(2)}</h3>  
        <ExpenseList expenses={expenses} onDelete={deleteExpense}/>
    </div>
    </div>
   
  )
}

export default App
