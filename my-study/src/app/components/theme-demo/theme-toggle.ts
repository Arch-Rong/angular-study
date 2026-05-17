import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

/**
 * 组件 A：只负责「改」全局主题
 * 通过 inject 拿到全局单例，不经过父组件传参
 */
@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
})
export class ThemeToggle {
  /** inject = 从 Angular 容器取出 ThemeService 唯一实例 */
  protected readonly themeStore = inject(ThemeService);
}
