import {useState, useRef} from 'react'

function ExpenseForm({onAddExpense}) {

 const [title,setTitle]=useState("");
 const [amount,setAmount]=useState("");
 const titleref=useRef();

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(!title || !amount){
      alert("please fill all the fields")
    }

    const newExpense={
      id:Date.now(),
      title:title,
      amount: parseFloat( amount)
    }

    onAddExpense(newExpense);
    setTitle("");
    setAmount("");
    titleref.current.focus();
    
  }

  return (
    <div>
       
      <form className="expense-form" onSubmit={handleSubmit}>
        
         <input type="text" name="" 
         value={title} onChange={(e)=>setTitle(e.target.value)} 
         placeholder="Expense Title" ref={titleref}  />
         <input type="number" name=""
         value={amount} onChange={(e)=> setAmount(e.target.value)}
           placeholder="Amount" />
        <button>Add Expense</button>
      </form>
   </div>

    
  )
}

export default ExpenseForm
