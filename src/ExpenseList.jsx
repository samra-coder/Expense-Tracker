
import ExpenseItem from "./ExpenseItem";

function ExpenseList({expenses,onDelete}) {
     if(expenses.length===0){
      return <p className='no-exp'>no expenses yet</p>
     }
    

  return (
    <div> 
    
    <div className='expense-list'>
        {expenses.map((item)=> (
        <ExpenseItem key={item.id} item={item} onDelete={onDelete} />
        ))}
      </div>
    </div>
  )
}

export default ExpenseList
