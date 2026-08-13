import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnvoCheckout } from '../../components/OnvoCheckout';
import { recordPayment } from '../../services/api';

export default function PaymentPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [paymentOption, setPaymentOption] = useState('total');
  const navigate = useNavigate();

  const TOTAL_AMOUNT = 10000;
  const DEPOSIT_AMOUNT = 5000;

  useEffect(() => {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
      navigate('/verify');
    } else {
      try {
        setCurrentUser(JSON.parse(userStr));
      } catch (e) {
        navigate('/verify');
      }
    }
  }, [navigate]);

  const handleSuccess = async (paymentResult) => {
    try {
      const selectedAmount = paymentOption === 'deposit' ? DEPOSIT_AMOUNT : TOTAL_AMOUNT;

      // Registrar la transacción en Supabase
      await recordPayment({
        userId: currentUser.id || currentUser.id_number,
        amount: selectedAmount,
        currency: 'CRC',
        paymentMethod: 'onvo_pay',
        paymentRef: paymentResult.id || paymentResult.paymentIntentId,
        status: 'completed'
      });
      setPaymentSuccess(true);
    } catch (err) {
      setErrorMessage('El pago fue procesado correctamente pero hubo un inconveniente al registrar la confirmación.');
    }
  };

  if (!currentUser) return null;

  const clientName = currentUser.full_name || currentUser.fullName || currentUser.nombre || 'Cliente';
  const clientId = currentUser.id_number || currentUser.idNumber || currentUser.cedula || 'N/A';
  const selectedAmount = paymentOption === 'deposit' ? DEPOSIT_AMOUNT : TOTAL_AMOUNT;

  return (
    <div className="min-h-screen bg-slate-50 p-4 flex flex-col justify-between max-w-md mx-auto">
      {paymentSuccess ? (
        <div className="my-auto bg-white p-6 rounded-2xl shadow-lg text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-4xl">check_circle</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">¡Reserva Confirmada!</h2>
          <p className="text-sm text-gray-600">
            Hemos recibido tu pago para <span className="font-semibold">{clientName}</span>.
          </p>
          <button
            onClick={() => {
              localStorage.removeItem('currentUser');
              navigate('/');
            }}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 cursor-pointer"
          >
            Volver al Inicio
          </button>
        </div>
      ) : (
        <div className="space-y-6 pt-4">
          {/* Header */}
          <div className="flex items-center space-y-1">
            <button onClick={() => navigate(-1)} className="p-2 text-gray-600 hover:text-gray-900 cursor-pointer">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900 text-center flex-1 pr-8">Método de Pago</h1>
          </div>

          {/* Resumen del Pago */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Detalles de la Reserva</h3>
            <div className="flex justify-between text-sm py-1 border-b border-gray-50">
              <span className="text-gray-500">Cliente</span>
              <span className="font-semibold text-gray-800">{clientName}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-gray-50">
              <span className="text-gray-500">Cédula</span>
              <span className="font-semibold text-gray-800">{clientId}</span>
            </div>

            <div className="pt-1">
              <p className="text-xs font-semibold text-gray-500 mb-2">Selecciona el tipo de pago</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentOption('deposit')}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${paymentOption === 'deposit' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white'}`}
                >
                  <p className="text-xs text-gray-500">Abono</p>
                  <p className="font-bold text-slate-900">₡{DEPOSIT_AMOUNT.toLocaleString()}</p>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentOption('total')}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${paymentOption === 'total' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white'}`}
                >
                  <p className="text-xs text-gray-500">Pago total</p>
                  <p className="font-bold text-slate-900">₡{TOTAL_AMOUNT.toLocaleString()}</p>
                </button>
              </div>
            </div>

            <div className="flex justify-between text-base py-1 pt-2 font-bold text-slate-900">
              <span>Total a Pagar</span>
              <span className="text-orange-600">₡{selectedAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Opciones de Pago Soportadas */}
          <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 flex items-start space-x-3 text-xs text-blue-900">
            <span className="material-symbols-outlined text-blue-600 text-lg">verified_user</span>
            <p>
              Onvo Pay acepta tarjetas de débito/crédito y transferencias SINPE Móvil con confirmación inmediata.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium">
              {errorMessage}
            </div>
          )}

          {/* Botón Integrado de Onvo */}
          <OnvoCheckout
            amount={selectedAmount}
            user={currentUser}
            onSuccess={handleSuccess}
            onError={(msg) => setErrorMessage(msg)}
          />
        </div>
      )}
    </div>
  );
}