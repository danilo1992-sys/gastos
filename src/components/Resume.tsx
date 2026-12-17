import { useEffect, useState } from 'react';
import { transactionsService } from '../services/transactionsService';

export default function Resume() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    transactionsService.getMonthlyIncome().then(setTotal).catch(console.error);
  }, []);

  return (
    <div className="rounded-xl border py-4 w-fit">
      <h2 className="mb-2.5 font-bold px-15 text-2xl">Total vendido del mes</h2>
      <h1 className="font-bold px-14 text-xl">
        {total.toLocaleString('es-AR', {
          style: 'currency',
          currency: 'ARS',
        })}
      </h1>
    </div>
  );
}
