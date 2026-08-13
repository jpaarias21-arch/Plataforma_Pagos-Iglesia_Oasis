import { supabase } from './supabaseClient';
import { normalizeID } from '../utils/formatters';

// Función auxiliar para garantizar que la cédula quede solo en números de 9 dígitos
const cleanIDString = (id) => {
  if (!id) return '';
  // Intenta con el formateador, si falla o no viene, remueve manualmente todo lo que no sea número
  const formatted = normalizeID ? normalizeID(id) : id;
  return String(formatted).replace(/\D/g, '').trim();
};

// 1. Verificar si la cédula ya está registrada
export const checkUserId = async (idNumber) => {
  const normalizedId = cleanIDString(idNumber);

  if (!normalizedId) {
    console.warn('Cédula inválida o vacía tras limpiarla:', idNumber);
    return { registered: false, user: null };
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id_number', normalizedId)
      .maybeSingle();

    if (error) {
      console.error('Error de Supabase en checkUserId:', error.message, error.details);
      throw error;
    }

    return { registered: !!data, user: data || null };
  } catch (err) {
    console.error('Excepción al consultar cédula:', err);
    throw err;
  }
};

// 2. Registrar un nuevo usuario/asistente
export const registerUser = async (userData) => {
  const normalizedId = cleanIDString(userData.idNumber || userData.id_number);

  try {
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          id_number: normalizedId,
          full_name: userData.fullName || userData.full_name,
          email: userData.email,
          phone: userData.phone,
          family_phone: userData.familyPhone || userData.family_phone || null
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error de Supabase en registerUser:', error.message, error.details);
      throw error;
    }

    return { success: true, user: data };
  } catch (err) {
    console.error('Excepción al registrar usuario:', err);
    throw err;
  }
};

// 3. Registrar una transacción/pago
export const recordPayment = async (paymentData) => {
  try {
    const { data, error } = await supabase
      .from('payments')
      .insert([
        {
          user_id: paymentData.userId,
          amount: paymentData.amount,
          currency: paymentData.currency || 'CRC',
          payment_method: paymentData.paymentMethod || 'onvo_pay',
          payment_ref: paymentData.paymentRef || null,
          status: paymentData.status || 'completed'
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error de Supabase en recordPayment:', error.message, error.details);
      throw error;
    }

    return { success: true, payment: data };
  } catch (err) {
    console.error('Excepción al registrar pago:', err);
    throw err;
  }
};