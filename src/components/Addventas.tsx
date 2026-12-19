import { type FormEvent, useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { Data } from '../lib/data';
import Notification from './Notification';
import VentasMes from './ResumenMes';
import VentasList from './VentasList';

export default function Addventas() {
  const { createTransactionAsync, isCreating } = useTransactions();
  const [producto, setProducto] = useState('');
  const [precioUnitario, setPrecioUnitario] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const monthLabel = Data();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess(false);

    const unitPrice = Number(precioUnitario);
    const quantity = Number(cantidad);
    const amount = unitPrice * quantity;

    if (!producto.trim() || unitPrice <= 0 || quantity <= 0 || !date) {
      setError('Completá el producto, el precio, la cantidad y la fecha.');
      return;
    }

    try {
      await createTransactionAsync({
        category_id: null,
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
    <div className="w-full max-w-5xl rounded-xl border p-4">
      <h1 className="font-bold">Vendido en {monthLabel}</h1>
      <p>Venta neta del mes</p>
      <form
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="producto"
          value={producto}
          onChange={(event) => setProducto(event.target.value)}
          placeholder="Qué vendiste"
          aria-label="Qué vendiste"
          className="input w-full"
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
          className="input w-full"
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
          className="input w-full"
        />
        <input
          type="date"
          name="fecha"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-label="Fecha de venta"
          className="input w-full"
        />
        <button
          className="btn btn-primary w-full sm:col-span-2 lg:col-span-1"
          type="submit"
          disabled={isCreating}
        >
          {isCreating ? 'Guardando...' : 'Agregar venta'}
        </button>
      </form>
      {(error || success) && (
        <Notification
          text={error || 'Venta agregada correctamente.'}
          type={error ? 'error' : 'success'}
        />
      )}
      <VentasList />
      <VentasMes />
    </div>
  );
}
