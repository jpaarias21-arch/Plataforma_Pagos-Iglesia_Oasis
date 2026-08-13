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
  return formatIDInput(id);
};

/**
 * Normaliza una cédula a solo dígitos.
 */
export const normalizeID = (id) => {
  if (!id) return '';
  return String(id).replace(/\D/g, '').slice(0, 9);
};

/**
 * Formatea una cédula en vivo con patrón 1-1234-5678.
 */
export const formatIDInput = (id) => {
  const cleaned = normalizeID(id);
  if (cleaned.length <= 1) return cleaned;
  if (cleaned.length <= 5) return `${cleaned[0]}-${cleaned.slice(1)}`;
  return `${cleaned[0]}-${cleaned.slice(1, 5)}-${cleaned.slice(5)}`;
};