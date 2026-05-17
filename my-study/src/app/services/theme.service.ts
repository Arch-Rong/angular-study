import { Injectable, computed, effect, signal } from '@angular/core';

/** 主题枚举：全局只允许这两种取值 */
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'my-study-theme';

/**
 * 全局主题 Store（类似 React Zustand 的 store）
 *
 * - @Injectable({ providedIn: 'root' }) → 整个应用只有**一个实例**
 * - 任意组件 inject(ThemeService) → 读到的是**同一份** signal
 * - 不需要 props 一层层传，也不需要 Context
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  /**
   * 核心状态：全局唯一的主题 signal
   * 谁调用 theme() 读、theme.set / toggle 写，大家都在改这一份数据
   */
  readonly theme = signal<Theme>(this.readStoredTheme());

  /** 派生状态：由 theme 计算得出，theme 变则自动变（类似 useMemo） */
  readonly isDark = computed(() => this.theme() === 'dark');

  readonly label = computed(() => (this.isDark() ? '深色模式' : '浅色模式'));

  constructor() {
    /**
     * 副作用：theme 变化时同步到 <html> 和 localStorage
     * 放在 Service 里，所有页面、所有组件都能受益，无需各自写一遍
     */
    effect(() => {
      const current = this.theme();
      document.documentElement.dataset['theme'] = current;
      localStorage.setItem(STORAGE_KEY, current);
    });
  }

  /** 在 light / dark 之间切换 */
  toggle(): void {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }

  /** 直接设为指定主题 */
  setTheme(theme: Theme): void {
    this.theme.set(theme);
  }

  private readStoredTheme(): Theme {
    if (typeof localStorage === 'undefined') {
      return 'light';
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  }
}
