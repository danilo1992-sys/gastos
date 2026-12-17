import { useState } from 'react';

const opciones = [
  { value: 'Tarjeta', label: 'Tarjeta' },
  { value: 'Casa', label: 'Casa' },
];

export default function Addgastos() {
  const [opcion, setOpciones] = useState('Tarjeta');
  return (
    <div className="w-fit rounded-xl border p-4 flex gap-4 ">
      <input
        className="input w-48"
        id="description"
        name="description"
        placeholder="Descripción"
        type="text"
      />

      <input
        type="text"
        value="0"
        aria-label="Monto"
        data-input-numbre-input
        className="pl-5 border rounded-lg w-40"
        placeholder="Monto"
      />
      <label className="flex items-center gap-2">
        Tipo:
        <select
          value={opcion}
          onChange={(e) => setOpciones(e.target.value)}
          className="rounded-lg border p-2"
        >
          {opciones.map((op) => (
            <option key={op.value} value={op.value}>
              {op.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
