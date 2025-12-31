import React, { useState } from 'react'

const App = () => {
    const [title, setTitle] = useState("")
    const [details, setDetails] = useState("")
    const [task, setTask] = useState([])
 
   
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=> {
      e.preventDefault();
      const copyTask = [...task];
      copyTask.push({title, details});
      setTask(copyTask);
     
      
      
        setTitle('')
        setDetails('')
      }} className='flex flex-col gap-4 lg:w-1/2 p-10 items-start'>
         <h1 className='font-bold text-4xl'>Add Notes</h1>
         <input type="text" placeholder='Enter Notes Heading'
         className='border-2 px-5 font-medium w-full py-2 rounded outline-none'
         value={title}
         onChange={(e)=> {setTitle(e.target.value)}} />
         

       <textarea type="text" placeholder='Write Details Here' 

       className='border-2 px-5 font-medium h-32 w-full py-2 rounded outline-none'
       value={details}
       onChange={(e)=> {setDetails(e.target.value)}}
       />

       <button className='bg-white font-medium hover:cursor-pointer active:scale-95 text-black px-5 py-2 w-full rounded'>Add Note</button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='font-bold text-4xl'>Recent Notes</h1>
      <div className='flex flex-wrap justify-start items-start mt-6 gap-5 h-[90%] overflow-auto'>
        {task.map(function(elem, idx){
            return <div key={idx} className="flex relative flex-col justify-between items-start h-52 w-40 rounded-xl text-black bg-cover px-4 pt-9 pb-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
                <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='leading-tight font-semibold text-sm mt-2 text-gray-600'>{elem.details}</p>
                </div>
                <button onClick={(idx)=> {
                    const pastetask = [...task];
                    pastetask.splice(idx, 1)
                    setTask(pastetask);

                }} className='w-full cursor-pointer hover:bg-red-600 active:scale-95 text-xs font-bold rounded bg-red-500 py-1 text-white '>Delete</button>
            </div>
        })}
       
      </div>
      </div>
    </div>
  )
}

export default App


