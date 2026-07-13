import React from 'react'
import { Link } from 'react-router-dom'

export default function Layout({ children }){
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="w-72 bg-slate-800 text-white p-5">
          <div className="mb-8 text-lg font-semibold">CRM Empresa</div>
          <nav className="space-y-3">
            <Link className="block p-2 rounded hover:bg-slate-700" to="/">Dashboard</Link>
            <Link className="block p-2 rounded hover:bg-slate-700" to="/formularios">Formularios</Link>
            <Link className="block p-2 rounded hover:bg-slate-700" to="/comida">Menú</Link>
            <Link className="block p-2 rounded hover:bg-slate-700" to="/radios">Radios</Link>
            <Link className="block p-2 rounded hover:bg-slate-700" to="/salas">Salas</Link>
            <Link className="block p-2 rounded hover:bg-slate-700" to="/admin">Administración</Link>
          </nav>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
