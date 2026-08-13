import { supabase } from './supabaseClient';

// 1. Verificar si la cédula ya está registrada
export const checkUserId = async (idNumber) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id_number', idNumber)
    .maybeSingle(); // Retorna un solo objeto o null si no existe

  if (error) {
    console.error('Error verificando cédula:', error);
    throw error;
  }

  return { registered: !!data, user: data };
};

// 2. Registrar un nuevo usuario/asistente
export const registerUser = async (userData) => {
  const { data, error } = await supabase
    .from('users')
    .insert([
      {
        id_number: userData.idNumber,
        full_name: userData.fullName,
        email: userData.email,
        phone: userData.phone,
        family_phone: userData.familyPhone || null
      }
    ])
    .select()
    .single();

  if (error) {
    console.error('Error al registrar usuario:', error);
    throw error;
  }

  return { success: true, user: data };
};

// 3. Registrar una transacción/pago
export const recordPayment = async (paymentData) => {
  const { data, error } = await supabase
    .from('payments')
    .insert([
      {
        user_id: paymentData.userId,
        amount: paymentData.amount,
        currency: paymentData.currency || 'CRC',
        payment_method: paymentData.paymentMethod, // 'card', 'sinpe', etc.
        payment_ref: paymentData.paymentRef || null,
        status: paymentData.status || 'completed'
      }
    ])
    .select()
    .single();

  if (error) {
    console.error('Error al registrar pago:', error);
    throw error;
  }

  return { success: true, payment: data };
};