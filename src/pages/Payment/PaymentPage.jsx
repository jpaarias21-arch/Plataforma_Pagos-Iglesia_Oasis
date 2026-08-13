import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { OnvoCheckout } from '../../components/OnvoCheckout';
import { recordPayment } from '../../services/api';

export default function PaymentPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Opción activa: 'deposit' | 'total'
  const [paymentOption, setPaymentOption] = useState('total'); 
  
  // Estados editables para cada monto
  const [depositAmount, setDepositAmount] = useState(5000);
  const [totalAmount, setTotalAmount] = useState(10000);

  const navigate = useNavigate();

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

  // Obtener el monto actual según la tarjeta seleccionada
  const getSelectedAmount = () => {
    if (paymentOption === 'deposit') {
      return Number(depositAmount) || 0;
    }
    return Number(totalAmount) || 0;
  };

  // Manejadores de cambio numérico
  const handleDepositChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    setDepositAmount(val ? parseInt(val, 10) : '');
    setPaymentOption('deposit');
  };

  const handleTotalChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    setTotalAmount(val ? parseInt(val, 10) : '');
    setPaymentOption('total');
  };

  const handleSuccess = async (paymentResult) => {
    try {
      const selectedAmount = getSelectedAmount();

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
  const selectedAmount = getSelectedAmount();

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
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Detalles de la Reserva</h3>
            <div className="flex justify-between text-sm py-1 border-b border-gray-50">
              <span className="text-gray-500">Cliente</span>
              <span className="font-semibold text-gray-800">{clientName}</span>
            </div>
            <div className="flex justify-between text-sm py-1 border-b border-gray-50">
              <span className="text-gray-500">Cédula</span>
              <span className="font-semibold text-gray-800">{clientId}</span>
            </div>

            {/* Opciones de Pago Editables */}
            <div className="pt-1">
              <p className="text-xs font-semibold text-gray-500 mb-2">Selecciona o digita el monto a pagar</p>
              <div className="grid grid-cols-2 gap-3">
                
                {/* Campo Editable 1: Abono */}
                <div
                  onClick={() => setPaymentOption('deposit')}
                  className={`rounded-xl border p-3 cursor-pointer transition-all ${
                    paymentOption === 'deposit'
                      ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <p className="text-xs font-medium text-gray-500 mb-1">Abono</p>
                  <div className="flex items-center space-x-1 font-bold text-slate-900">
                    <span className="text-sm">₡</span>
                    <input
                      type="text"
                      value={depositAmount}
                      onChange={handleDepositChange}
                      onFocus={() => setPaymentOption('deposit')}
                      placeholder="0"
                      className="w-full bg-transparent font-bold text-slate-900 focus:outline-none text-base"
                    />
                  </div>
                </div>

                {/* Campo Editable 2: Pago Total */}
                <div
                  onClick={() => setPaymentOption('total')}
                  className={`rounded-xl border p-3 cursor-pointer transition-all ${
                    paymentOption === 'total'
                      ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <p className="text-xs font-medium text-gray-500 mb-1">Pago total</p>
                  <div className="flex items-center space-x-1 font-bold text-slate-900">
                    <span className="text-sm">₡</span>
                    <input
                      type="text"
                      value={totalAmount}
                      onChange={handleTotalChange}
                      onFocus={() => setPaymentOption('total')}
                      placeholder="0"
                      className="w-full bg-transparent font-bold text-slate-900 focus:outline-none text-base"
                    />
                  </div>
                </div>

              </div>
            </div>

            <div className="flex justify-between text-base py-1 pt-2 font-bold text-slate-900 border-t border-gray-100">
              <span>Total a Pagar</span>
              <span className="text-orange-600 text-lg">₡{selectedAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Banner Informativo */}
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

          {/* Checkout de Onvo */}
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