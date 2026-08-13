import { fetchAPI } from './api';

export const processPayment = async (paymentData) => {
  return await fetchAPI('/payments/process', {
    method: 'POST',
    body: JSON.stringify(paymentData),
  });
};

export const verifyPaymentRef = async (referenceNumber) => {
  return await fetchAPI(`/payments/verify/${referenceNumber}`);
};