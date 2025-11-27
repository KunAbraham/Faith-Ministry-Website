import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import './styles/theme.css'
import Home from './pages/Home'
import Sermons from './pages/Sermons'
import News from './pages/News'
import About from './pages/About'
import Donation from './pages/Donation'
import Contact from './pages/Contact'

const root = createRoot(document.getElementById('root'))

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}> 
        <Route index element={<Home />} />
        <Route path="sermons" element={<Sermons />} />
        <Route path="news" element={<News />} />
        <Route path="donation" element={<Donation />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
