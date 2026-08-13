import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';
import Stripe from 'stripe';

dotenv.config();

const { Pool } = pg;
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' })
  : null;

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a Base de Datos PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// -------------------------------------------------------------
// RUTA 1: Verificar si la cédula existe
// -------------------------------------------------------------
app.get('/api/users/verify/:idNumber', async (req, res) => {
  const { idNumber } = req.params;
  try {
    const result = await pool.query('SELECT * FROM users WHERE id_number = $1', [idNumber]);
    if (result.rows.length > 0) {
      return res.json({ registered: true, user: result.rows[0] });
    }
    return res.json({ registered: false });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error del servidor al verificar cédula' });
  }
});

// -------------------------------------------------------------
// RUTA 2: Registrar nuevo usuario
// -------------------------------------------------------------
app.post('/api/users/register', async (req, res) => {
  const { idNumber, fullName, email, phone, familyPhone } = req.body;
  try {
    const newUser = await pool.query(
      `INSERT INTO users (id_number, full_name, email, phone, family_phone)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [idNumber, fullName, email, phone, familyPhone]
    );
    res.status(201).json({ success: true, user: newUser.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar usuario en la base de datos' });
  }
});

// -------------------------------------------------------------
// RUTA 3: Procesar Pago con Tarjeta mediante Stripe
// -------------------------------------------------------------
app.post('/api/payments/charge-card', async (req, res) => {
  const { userId, amount, paymentMethodId, paymentRef } = req.body;

  if (!stripe) {
    return res.status(500).json({
      error: 'Falta STRIPE_SECRET_KEY en el servidor.',
    });
  }

  try {
    // 1. Crear el cobro en Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Monto en centavos (ej: 145000 para ₡1450.00 o $1450.00)
      currency: 'crc', // Moneda en colones o USD
      payment_method: paymentMethodId,
      confirm: true,
      automatic_payment_methods: { enabled: true, allow_redirects: 'never' }
    });

    // 2. Guardar el registro en la base de datos
    const newPayment = await pool.query(
      `INSERT INTO payments (user_id, amount, payment_method, payment_ref, status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, amount, 'card', paymentIntent.id || paymentRef, 'completed']
    );

    res.json({ success: true, payment: newPayment.rows[0] });
  } catch (err) {
    console.error('Error en el pago:', err);
    res.status(400).json({ error: err.message });
  }
});

// -------------------------------------------------------------
// RUTA 4: Crear Payment Intent en Onvo
// -------------------------------------------------------------
app.post('/api/create-onvo-intent', async (req, res) => {
  const onvoSecret = process.env.ONVO_SECRET_KEY;
  const onvoBase = process.env.ONVO_API_BASE_URL || 'https://api.onvopay.com';

  if (!onvoSecret) {
    return res.status(500).json({
      error: 'Falta ONVO_SECRET_KEY en el servidor. Configura la llave secreta de Onvo.',
    });
  }

  try {
    const { amount, currency = 'CRC', description, customer } = req.body || {};

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ error: 'El monto debe ser mayor a cero.' });
    }

    const response = await fetch(`${onvoBase}/v1/payment-intents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${onvoSecret}`,
      },
      body: JSON.stringify({
        amount: Number(amount),
        currency,
        description: description || 'Pago Oasis Nicoya',
        customer,
      }),
    });

    const raw = await response.text();
    let payload = {};

    if (raw) {
      try {
        payload = JSON.parse(raw);
      } catch {
        return res.status(502).json({
          error: 'Onvo devolvio una respuesta invalida.',
          raw,
        });
      }
    }

    if (!response.ok) {
      return res.status(response.status).json({
        error: payload?.message || payload?.error || 'No se pudo crear el intento de pago en Onvo.',
        details: payload,
      });
    }

    const paymentIntentId = payload?.id || payload?.paymentIntentId || payload?.payment_intent_id;

    if (!paymentIntentId) {
      return res.status(502).json({
        error: 'Onvo no devolvio paymentIntentId.',
        details: payload,
      });
    }

    return res.json({ paymentIntentId, details: payload });
  } catch (err) {
    console.error('Error creando intent de Onvo:', err);
    return res.status(500).json({
      error: 'Error del servidor al conectar con Onvo.',
      detail: err.message,
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));