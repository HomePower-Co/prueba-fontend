import { AVATAR_CONFIG } from '../constants';

export const generateAvatarUrl = (name: string): string => {
  const initials = name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
  
  const params = new URLSearchParams({
    name: initials,
    ...AVATAR_CONFIG.DEFAULT_PARAMS,
  });
  
  return `${AVATAR_CONFIG.BASE_URL}?${params.toString()}`;
};
