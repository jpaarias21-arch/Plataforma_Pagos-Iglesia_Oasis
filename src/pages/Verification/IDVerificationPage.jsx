import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkUserId } from '../../services/api';
import { formatIDInput, normalizeID } from '../../utils/formatters';

export default function IDVerificationPage() {
  const [idNumber, setIdNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    const normalizedId = normalizeID(idNumber);
    if (!normalizedId) return;

    setLoading(true);
    try {
      const response = await checkUserId(normalizedId);

      if (response.registered) {
        // Guardar usuario en el estado/localStorage y redirigir a pago
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        navigate('/payment');
      } else {
        // Redirigir a registro pasando la cédula
        navigate('/register', { state: { idNumber: normalizedId } });
      }
    } catch (err) {
      alert('Error al consultar la base de datos. Por favor reintente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_85%_115%,rgba(80,186,200,0.45),transparent_34%),linear-gradient(160deg,#0d1b3e_0%,#12395d_62%,#1a4a6a_100%)] text-white">
      <header className="h-14 px-4 flex items-center justify-between border-b border-white/10">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-8 h-8 rounded-full grid place-items-center hover:bg-white/10 transition-colors"
          aria-label="Volver"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <h1 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/85">Oasis Nicoya</h1>
        <div className="w-8" />
      </header>

      <main className="px-4 pt-10 pb-8">
        <form
          onSubmit={handleVerify}
          className="max-w-sm mx-auto rounded-[30px] border border-cyan-200/20 bg-[#0f2d56]/80 backdrop-blur-md shadow-[0_22px_40px_rgba(0,0,0,0.25)] p-6"
        >
          <div className="w-12 h-12 mx-auto rounded-2xl grid place-items-center bg-white/10 border border-white/25 mb-4">
            <span className="material-symbols-outlined text-[24px]">verified_user</span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-center">Verifica tu Registro</h2>
          <p className="text-center text-sm text-blue-100/80 mt-2 mb-6">
            Ingresa tu numero de cedula para continuar al siguiente paso.
          </p>

          <label className="text-xs font-semibold tracking-wide text-cyan-100/90 mb-2 block">Numero de Cedula</label>
          <div className="rounded-xl bg-[#0a2140] border border-cyan-200/20 focus-within:border-cyan-300/60 px-3 h-12 flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-[18px] text-cyan-200/75">badge</span>
            <input
              type="text"
              placeholder="Ej: 1-1234-5678"
              value={idNumber}
              onChange={(e) => setIdNumber(formatIDInput(e.target.value))}
              required
              className="w-full bg-transparent text-sm placeholder:text-slate-400 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full h-12 rounded-xl bg-gradient-to-r from-[#0ea5a8] to-[#0b8cb8] hover:brightness-110 text-white font-semibold transition-all disabled:opacity-70"
          >
            {loading ? 'Consultando...' : 'Continuar'}
          </button>
        </form>
      </main>
    </div>
  );
}