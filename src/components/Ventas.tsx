import { useEffect, useState } from 'react';
import { transactionsService } from '../services/transactionsService';

export default function Ventas() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    transactionsService
      .getMonthlyExpenses()
      .then(setTotal)
      .catch(console.error);
  }, []);

  return (
    <div className="w-fit rounded-xl border py-4">
      <h2 className="mb-2.5 font-bold px-15 text-2xl">Total gastado del mes</h2>
      <h1 className="font-bold px-14 text-xl">
        {total.toLocaleString('es-AR', {
          style: 'currency',
          currency: 'ARS',
        })}
      </h1>
    </div>
  );
}
