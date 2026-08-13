import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from '../pages/Home/HomePage';
import IDVerificationPage from '../pages/Verification/IDVerificationPage';
import RegisterPage from '../pages/Register/RegisterPage';
import PaymentPage from '../pages/Payment/PaymentPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/verify" element={<IDVerificationPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}