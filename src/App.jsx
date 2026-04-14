import { useState, useEffect } from 'react'
//import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() { 

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      setTodos(todos)
    }
  }, [])
  

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  
  


  const handleEdit = (e, id)=>{ 
    let t = todos.filter(i=>i.id === id) 
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleDelete= (e, id)=>{  
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleAdd= ()=>{
    setTodos([...todos, {id: uuidv4(), todo, isCompleted: false}])
    setTodo("") 
    saveToLS()
  }
  
  const handleChange= (e)=>{ 
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item=>{
      return item.id === id;
    }) 
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }
  

  return (
    < >
     
       <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-yellow-200 min-h-[80vh] md:w-1/2">
        <h1 className='font-bold text-center text-xl text-white'>No-task</h1>
         <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold text-white'>Add a Todo</h2>
          <input  onChange={handleChange} value={todo} type="text" className='w-full rounded-full px-5 py-1' />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-yellow-400 hover:bg-yellow-350 disabled:bg-yellow-300 p-2 py-1 text-sm font-bold text-white rounded-md'>Save</button>
         </div>
         <div className='flex gap-3'>
         <input className='my-4 ' onChange={toggleFinished} type="checkbox" checked={showFinished} />
        <h2 className='text-white font-bold my-2'>Show Finished</h2>
         </div>
         <h2 className='text-lg font-bold text-white'>Your Todos</h2>
         <div className="todos">
          {todos.length ===0 && <div className='text-center m-5 text-white font-extrabold'>No Todos to display</div> }
          {todos.map(item=>{
 
          return (showFinished || !item.isCompleted) && <div key={item.id} className={"todo flex md:w-1/2 my-3 justify-between text-white"}>
            <div className='flex gap-5'> 
            <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
            </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>handleEdit(e, item.id)} className='bg-yellow-400 hover:bg-yellow-300 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Edit</button>
              <button onClick={(e)=>{handleDelete(e, item.id)}} className='bg-yellow-400 hover:bg-yellow-300 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Delete</button>
            </div> 
          </div>
          })}
         </div>
        
       </div>
    </>
  )
}

export default App
