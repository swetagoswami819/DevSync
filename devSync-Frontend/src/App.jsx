import { useState } from 'react'
import {Routes , Route} from 'react-router-dom'
import Login  from './auth/login'
import Register from './auth/Register'
import Dashboard from './pages/dashboard'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element = {<Login/>}/>
        <Route path = '/login' element = {<Login/>}/>
        <Route path = '/register' element = {<Register/>}/>
        <Route path = '/dashboard' element = {<Dashboard/>} />
      </Routes>
    </>
  )
}

export default App
