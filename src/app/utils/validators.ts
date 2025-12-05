export const isValidMobile = (value: string) => {
  return /^[0-9]{10}$/.test(value);
};

export const isValidOtp = (value: string) => {
  return /^[0-9]{6}$/.test(value);
};

export const isValidEmail = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};
