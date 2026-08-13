import React, { useState } from 'react';

export function OnvoCheckout({ amount, user, onSuccess, onError }) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Tu lógica de llamada a la Edge Function o pasarela Onvo
      console.log('Iniciando pago por:', amount);
    } catch (err) {
      if (onError) onError(err.message || 'Error al procesar el pago');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handlePayment}
      disabled={loading}
      className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
    >
      <span className="material-symbols-outlined">payments</span>
      <span>{loading ? 'Preparando Pasarela...' : `Pagar ₡${amount.toLocaleString()} con Onvo`}</span>
    </button>
  );
}