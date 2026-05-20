export const sanitizeText = (value: string): string => {
  if (!value) {
    return '';
  }

  return value.replace(/[<>]/g, '').trim();
};
