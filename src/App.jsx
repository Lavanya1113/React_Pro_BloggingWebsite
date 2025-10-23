import React from 'react'
import './App.css'
import Login from './Pages/Login/Login'
import Registration from './Pages/Registration/Registration'
import Home from './Pages/Home/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import CategoryBlog from './Pages/CategoryBlogs/CategoryBlog'
import DedicatedBlog from './Pages/DedicatedBlogs/DedicatedBlog'

import {Routes, Route} from 'react-router-dom'

function App() {
  
  return (
    <>    
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/Registration' element={<Registration />} />
        <Route path='/Blogs/:category' element={<CategoryBlog />} />
        <Route path='/Blog/:id' element={<DedicatedBlog />} />
      </Routes>
   
      <Footer />
    
    </>
  )
}

export default App
