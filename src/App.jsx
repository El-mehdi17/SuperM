 import { useState } from 'react'

import './App.css'
import Navbar from './Navbar/navbar'
import { Outlet } from 'react-router'
import Layout from './Layout'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Layout />
    <Outlet />
    </>
  )
}

export default App
 



