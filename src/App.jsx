import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './componenets/Navbar/Navbar'
import Home from './componenets/Home/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    {/* <p className='bg-amber-500'>gdfggf</p> */}
    <Navbar/>
    <Home/>
    </>
  )
}

export default App
