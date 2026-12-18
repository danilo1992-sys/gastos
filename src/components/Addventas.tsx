import { format } from '@formkit/tempo';
import { type FormEvent, useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';

export default function Addventas() {
  const { categories, createTransactionAsync, isCreating } = useTransactions();
  const [producto, setProducto] = useState('');
  const [precioUnitario, setPrecioUnitario] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const monthLabel = format(new Date(), 'MMMM YYYY', 'es');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess(false);

    const unitPrice = Number(precioUnitario);
    const quantity = Number(cantidad);
    const amount = unitPrice * quantity;
    const category = categories.find((item) => item.type === 'income');

    if (!producto.trim() || unitPrice <= 0 || quantity <= 0 || !date) {
      setError('Completá el producto, el precio, la cantidad y la fecha.');
      return;
    }

    if (!category) {
      setError('No se encontró una categoría de venta.');
      return;
    }

    try {
      await createTransactionAsync({
        category_id: category.id,
        amount,
        type: 'income',
        description: `${producto.trim()} (${quantity} x ${unitPrice})`,
        transaction_date: date,
      });
      setProducto('');
      setPrecioUnitario('');
      setCantidad('1');
      setSuccess(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'No se pudo guardar la venta.',
      );
    }
  }

  return (
    <div className="w-full rounded-xl border p-4">
      <h1 className="font-bold">Vendido en {monthLabel}</h1>
      <p>Venta neta del mes</p>
      <form className="mt-4 flex gap-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="producto"
          value={producto}
          onChange={(event) => setProducto(event.target.value)}
          placeholder="Qué vendiste"
          aria-label="Qué vendiste"
          className="input"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          name="precioUnitario"
          value={precioUnitario}
          onChange={(event) => setPrecioUnitario(event.target.value)}
          placeholder="Precio unitario"
          aria-label="Precio unitario"
          className="input"
        />
        <input
          type="number"
          min="1"
          step="1"
          name="cantidad"
          value={cantidad}
          onChange={(event) => setCantidad(event.target.value)}
          placeholder="Cantidad"
          aria-label="Cantidad"
          className="input w-28"
        />
        <input
          type="date"
          name="fecha"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-label="Fecha de venta"
          className="input"
        />
        <button className="btn btn-primary" type="submit" disabled={isCreating}>
          {isCreating ? 'Guardando...' : 'Agregar venta'}
        </button>
      </form>
      {(error || success) && (
        <p className={error ? 'text-error' : 'text-success'}>
          {error || 'Venta agregada correctamente.'}
        </p>
      )}
    </div>
  );
}
