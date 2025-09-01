import { TrashIcon, PencilIcon, CheckIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

  const guardarEdicion = () => {
    if (nuevoTexto.trim()) {
      editarTarea(tarea.id, nuevoTexto.trim());
      setEditando(false);
    }
  };

  return (
    <div className="flex items-center gap-3 justify-between border-b border-gray-300 p-3 shadow-sm rounded">
      {editando ? (
        <input
          className="flex-1 border p-1 rounded"
          type="text"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
        />
      ) : (
        <span className={tarea.completed ? 'line-through' : 'text-gray-700'}>
          {tarea.text}
        </span>
      )}

      <input
        className="w-4 h-4"
        type="checkbox"
        checked={tarea.completed}
        onChange={() => toggleCompleted(tarea.id)}
      />

      {editando ? (
        <button onClick={guardarEdicion}>
          <CheckIcon className="w-5 h-5 text-green-500" />
        </button>
      ) : (
        <button onClick={() => setEditando(true)}>
          <PencilIcon className="w-5 h-5 text-blue-500" />
        </button>
      )}

      <button onClick={() => eliminarTarea(tarea.id)}>
        <TrashIcon className="w-5 h-5 text-red-500" />
      </button>
    </div>
  );
}
