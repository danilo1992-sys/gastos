import { useEffect, useState } from 'react';
import { transactionsService } from '../services/transactionsService';

export default function Resume() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    transactionsService.getMonthlyIncome().then(setTotal).catch(console.error);
  }, []);

  return (
    <div className="w-80 rounded-xl border py-4">
      <h2 className="mb-2.5 font-bold">Total vendido del mes</h2>
      <h1 className="font-bold">
        {total.toLocaleString('es-AR', {
          style: 'currency',
          currency: 'ARS',
        })}
      </h1>
    </div>
  );
}
