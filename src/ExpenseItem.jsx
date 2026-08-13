
function ExpenseItem({item, onDelete}) {
  return (
    <div>
     
        <span>{item.title } : </span>
        <span>Rs.{item.amount}  </span>
        <button onClick={ ()=> onDelete(item.id)}> ❌</button>
        </div>
  )
}

export default ExpenseItem
