import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateConfession from './pages/CreateConfession'
import MyConfessions from './pages/MyConfessions'

import './styles/App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
              path="/create"
              element={
                <ProtectedRoute>
                  <CreateConfession />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-confessions"
              element={
                <ProtectedRoute>
                  <MyConfessions />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App