export default function Addgastos() {
  return (
    <div className="w-80 rounded-xl border p-4">
      <label className="mb-2 block font-bold" htmlFor="description">
        Descripción
      </label>
      <input
        className="input w-full"
        id="description"
        name="description"
        placeholder="Descripción"
        type="text"
      />
    </div>
  );
}
