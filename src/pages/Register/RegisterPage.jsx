import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/api';
import { formatIDInput, normalizeID } from '../../utils/formatters';

export default function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialId = formatIDInput(location.state?.idNumber || '');

  const [formData, setFormData] = useState({
    idNumber: initialId,
    fullName: '',
    email: '',
    phone: '',
    familyPhone: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        idNumber: normalizeID(formData.idNumber),
      };
      const res = await registerUser(payload);
      if (res.success) {
        localStorage.setItem('currentUser', JSON.stringify(res.user));
        navigate('/payment');
      }
    } catch (err) {
      alert('Error al guardar el registro: ' + (err.message || 'Verifique los campos.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_85%_115%,rgba(80,186,200,0.45),transparent_34%),linear-gradient(160deg,#0d1b3e_0%,#12395d_62%,#1a4a6a_100%)] text-white">
      <header className="h-14 px-4 flex items-center justify-between border-b border-white/10">
        <button
          type="button"
          onClick={() => navigate('/verify')}
          className="w-8 h-8 rounded-full grid place-items-center hover:bg-white/10 transition-colors"
          aria-label="Volver"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <h1 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/85">Oasis Nicoya</h1>
        <div className="w-8" />
      </header>

      <main className="px-4 pt-5 pb-8">
        <form
          onSubmit={handleSubmit}
          className="max-w-sm mx-auto rounded-[30px] border border-cyan-200/20 bg-[#0f2d56]/80 backdrop-blur-md shadow-[0_22px_40px_rgba(0,0,0,0.25)] p-5"
        >
          <h2 className="text-3xl font-bold leading-tight text-center">Completa tus datos</h2>
          <p className="text-center text-sm text-blue-100/80 mt-2 mb-5">
            Ingresa tu informacion para continuar con el proceso de registro.
          </p>

          <div className="space-y-3">
            <Field
              label="Numero de Cedula"
              icon="badge"
              value={formData.idNumber}
              onChange={(value) => setFormData({ ...formData, idNumber: formatIDInput(value) })}
              required
              placeholder="Ej: 1-1234-5678"
            />

            <Field
              label="Nombre Completo"
              icon="person"
              value={formData.fullName}
              onChange={(value) => setFormData({ ...formData, fullName: value })}
              required
              placeholder="Ej. Juan Perez"
            />

            <Field
              label="Correo Electronico"
              icon="mail"
              type="email"
              value={formData.email}
              onChange={(value) => setFormData({ ...formData, email: value })}
              required
              placeholder="juan@ejemplo.com"
            />

            <Field
              label="Numero de Telefono"
              icon="call"
              type="tel"
              value={formData.phone}
              onChange={(value) => setFormData({ ...formData, phone: value })}
              required
              placeholder="+506 8888 8888"
            />

            <Field
              label="Numero Familiar"
              icon="call"
              type="tel"
              value={formData.familyPhone}
              onChange={(value) => setFormData({ ...formData, familyPhone: value })}
              placeholder="+506 0000 0000"
            />
          </div>

          <p className="text-[11px] leading-tight text-blue-100/75 mt-4">
            Si ya realizaste el pago, ingresa el numero de referencia para agilizar tu registro.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full h-11 rounded-full bg-gradient-to-r from-[#d5a430] to-[#c48e1d] text-white font-semibold hover:brightness-110 transition-all disabled:opacity-70"
          >
            {loading ? 'Guardando...' : 'Continuar al Pago'}
          </button>
        </form>
      </main>
    </div>
  );
}

function Field({ label, icon, value, onChange, required, placeholder, type = 'text' }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold tracking-wide text-cyan-100/90 mb-1 block">{label}</span>
      <span className="rounded-xl bg-[#0a2140] border border-cyan-200/20 focus-within:border-cyan-300/60 px-3 h-11 flex items-center gap-2 transition-colors">
        <span className="material-symbols-outlined text-[16px] text-cyan-200/75">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm placeholder:text-slate-400 outline-none"
        />
      </span>
    </label>
  );
}