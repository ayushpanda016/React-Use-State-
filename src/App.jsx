import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState({user:'Harsh',age:21})
  const [arr, setarr] = useState([10,20,30])
  const [number, setnumber] = useState(100)

  const btnClicked =()=>{
    const newnum = {...num};
    newnum.user = 'ayush'
    newnum.age = 20
    setNum(newnum)
    
    setnumber(prev => (prev + 1))
    setnumber(prev => (prev + 1))
    setnumber(prev => (prev + 1))
    
    const newarr = [...arr]
    newarr.push(40)
    setarr(newarr)

    
  }
  return (
    <div>
      <h1>hello guys {num.user} {num.age} <br />{arr} <br />{number}</h1>
      <button onClick={btnClicked} >click</button>
    </div>
  )
}

export default App
