import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

/**
 * 组件 B：只负责「读」并展示全局主题
 * 与 ThemeToggle 没有父子关系，但共享同一份 ThemeService 状态
 */
@Component({
  selector: 'app-theme-status',
  templateUrl: './theme-status.html',
  styleUrl: './theme-status.css',
})
export class ThemeStatus {
  protected readonly themeStore = inject(ThemeService);
}
