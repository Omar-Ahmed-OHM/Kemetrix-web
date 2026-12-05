export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const isEgyptianMobile = (value: string) => /^0?1[0125]\d{8}$/.test(value.replace(/\s/g, ""));

export const isStrongEnoughPassword = (value: string) => value.length >= 8;

export const isFilled = (value: string) => value.trim().length > 0;
