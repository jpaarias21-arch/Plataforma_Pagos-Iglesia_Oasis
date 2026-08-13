/**
 * Formatea un monto numérico a colones costarricenses (CRC)
 */
export const formatCRC = (amount) => {
  if (amount === undefined || amount === null) return '₡0';
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formatea una cédula costarricense (opcional)
 */
export const formatID = (id) => {
  if (!id) return '';
  const cleaned = id.replace(/\D/g, '');
  if (cleaned.length === 9) {
    return `${cleaned[0]}-${cleaned.slice(1, 5)}-${cleaned.slice(5)}`;
  }
  return id;
};