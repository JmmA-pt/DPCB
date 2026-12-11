import { getBoardsCatalog } from '../data/boards';
import { BOARD_MAP_CSS } from './styles';
import { BOARD_MAP_HTML_BODY } from './template';

declare global {
  interface Window {
    __BOARDS__?: ReturnType<typeof getBoardsCatalog>;
  }
}

export function mountDynamicPcbApp(): void {
  document.title = 'Dynamic PCB — beauty of Hardware';
  if (!document.getElementById('dynamicPcbStyles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'dynamicPcbStyles';
    styleEl.textContent = BOARD_MAP_CSS;
    document.head.appendChild(styleEl);
  }
  document.body.innerHTML = BOARD_MAP_HTML_BODY;
  window.__BOARDS__ = getBoardsCatalog();
}

mountDynamicPcbApp();
void import('./main');
