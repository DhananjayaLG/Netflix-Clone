import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route , Routes } from 'react-router-dom'
import VideoPage from './pages/VideoPage'
import Navbar from './components/Navbar'
import Search from './pages/Search'
import Movies from './pages/Movies'
function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/video/:id' element={<VideoPage/>}/>
          <Route path='/search' element={<Search/>}/>
          <Route path='/movies/:category' element={<Movies/>}/>
        </Routes>
    </BrowserRouter>

    
  )
}

export default App
