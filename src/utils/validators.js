// Validaciones comunes para formularios
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidPhone = (phone) => {
  return phone.replace(/\D/g, '').length >= 8;
};

export const isNotEmpty = (value) => {
  return value && value.trim().length > 0;
};