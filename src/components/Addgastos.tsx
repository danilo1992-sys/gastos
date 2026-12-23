import { useEffect, useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import type { PaymentStatus } from '../type/database';
import GastosList from './GastosList';
import Notification from './Notification';
import { ResumenMes } from './ResumenMes';

const opciones = [
  { value: 'Tarjeta', label: 'Tarjeta' },
  { value: 'Casa', label: 'Casa' },
  { value: 'Bps', label: 'Bps' },
  { value: 'Monopatin', label: 'Monopatin' },
  { value: 'Celular', label: 'Celular' },
  { value: 'Peluches', label: 'Peluches' },
  { value: 'Electrificacion', label: 'Electrificacion' },
  { value: 'Baral', label: 'Baral' },
  { value: 'Otros', label: 'Otros' },
];

const pago = [
  { value: 'Pagado', label: 'Pagado' },
  { value: 'Pendiente', label: 'Pendiente' },
];

export default function Addgastos() {
  const { categories, createTransactionAsync, isCreating } = useTransactions();
  const [opcion, setOpciones] = useState('Tarjeta');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [pay, setPay] = useState('Pendiente');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const expenseCategories = categories.filter(
    (category) => category.type === 'expense',
  );
  const categoryOptions =
    expenseCategories.length > 0
      ? expenseCategories.map((category) => ({
          value: category.name,
          label: category.name,
        }))
      : opciones;

  useEffect(() => {
    if (
      expenseCategories.length > 0 &&
      !expenseCategories.some((category) => category.name === opcion)
    ) {
      setOpciones(expenseCategories[0].name);
    }
  }, [expenseCategories, opcion]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess(false);

    const category = expenseCategories.find((item) => item.name === opcion);
    const numericAmount = Number(amount);

    if (!description.trim() || !numericAmount || numericAmount < 0 || !date) {
      setError('Completá la descripción, el monto y la fecha.');
      return;
    }

    try {
      await createTransactionAsync({
        category_id: category?.id ?? null,
        amount: numericAmount,
        type: 'expense',
        description: description.trim(),
        transaction_date: date,
        payment_status:
          pay === 'Pagado' ? ('paid' as PaymentStatus) : 'pending',
      });
      setDescription('');
      setAmount('');
      setSuccess(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'No se pudo guardar el gasto.',
      );
    }
  }

  return (
    <div className="w-full max-w-5xl overflow-x-auto rounded-xl border p-4">
      <form
        onSubmit={handleSubmit}
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <input
          className="input w-full"
          id="description"
          name="description"
          placeholder="Descripción"
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-label="Monto"
          className="input w-full"
          placeholder="Monto"
        />
        <label className="flex w-full flex-col gap-1">
          <select
            value={opcion}
            onChange={(e) => setOpciones(e.target.value)}
            className="w-full rounded-lg border p-2"
          >
            {categoryOptions.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </label>
        <input
          className="input w-full"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <select
          value={pay}
          onChange={(e) => setPay(e.target.value)}
          className="w-full rounded-lg border p-2"
        >
          {pago.map((op) => (
            <option key={op.value} value={op.value}>
              {op.label}
            </option>
          ))}
        </select>
        <button
          className="btn btn-primary w-full"
          type="submit"
          disabled={isCreating}
        >
          {isCreating ? 'Guardando...' : 'Agregar gastos'}
        </button>
        {(error || success) && (
          <div className="sm:col-span-2 lg:col-span-6">
            <Notification
              text={error || 'Gasto agregado correctamente.'}
              type={error ? 'error' : 'success'}
            />
          </div>
        )}
      </form>
      <GastosList />
      <ResumenMes />
    </div>
  );
}
