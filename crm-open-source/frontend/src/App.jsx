import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/auth/Login'
import Dashboard from './pages/Dashboard'
import Forms from './pages/Forms'
import Food from './pages/Food'
import Radios from './pages/Radios'
import Rooms from './pages/Rooms'
import Admin from './pages/Admin'
import Layout from './components/Layout'

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={<Layout><Dashboard/></Layout>} />
      <Route path="/formularios" element={<Layout><Forms/></Layout>} />
      <Route path="/comida" element={<Layout><Food/></Layout>} />
      <Route path="/radios" element={<Layout><Radios/></Layout>} />
      <Route path="/salas" element={<Layout><Rooms/></Layout>} />
      <Route path="/admin" element={<Layout><Admin/></Layout>} />
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  )
}
