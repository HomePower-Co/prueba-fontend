import { generateAvatarUrl } from '../../../shared/utils/avatarUtils';
import { AVATAR_CONFIG } from '../../../shared/constants';

describe('generateAvatarUrl', () => {
  it('Debe generar URL con iniciales en mayúsculas (hasta 2 letras)', () => {
    const url = generateAvatarUrl('John Doe');
    const params = new URLSearchParams(url.split('?')[1]);

    expect(url.startsWith(AVATAR_CONFIG.BASE_URL)).toBe(true);
    expect(params.get('name')).toBe('JD');
  });

  it('Debe respetar parámetros por defecto', () => {
    const url = generateAvatarUrl('Ana');
    const params = new URLSearchParams(url.split('?')[1]);

    expect(params.get('background')).toBe(AVATAR_CONFIG.DEFAULT_PARAMS.background);
    expect(params.get('color')).toBe(AVATAR_CONFIG.DEFAULT_PARAMS.color);
    expect(params.get('size')).toBe(AVATAR_CONFIG.DEFAULT_PARAMS.size);
  });

  it('Debe limitar iniciales a 2 caracteres', () => {
    const url = generateAvatarUrl('John Ronald Reuel');
    const params = new URLSearchParams(url.split('?')[1]);

    expect(params.get('name')).toBe('JR');
  });
});
