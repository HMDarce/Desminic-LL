import React from 'react'

export default function Dashboard(){
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {['Formularios', 'PDFs', 'Comida', 'Radios'].map((title) => (
          <div key={title} className="rounded-xl bg-white p-5 shadow-sm">
            <span className="block text-sm text-slate-500">{title}</span>
            <p className="mt-3 text-3xl font-semibold">0</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">Actividad reciente</h2>
          <p className="text-sm text-slate-600">Aquí aparecerán las últimas acciones del sistema.</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">Estado de módulos</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>Formularios: Activo</li>
            <li>Comida: Activo</li>
            <li>Radios: En diseño</li>
            <li>Salas: En diseño</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
