export const checkUserExists = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('user');
};

export const getUser = (): any | null => {
  if (typeof window === 'undefined') return null;
  const userData = localStorage.getItem('user');
  if (!userData) return null;
  try {
    return JSON.parse(userData);
  } catch (e) {
    return null;
  }
};
