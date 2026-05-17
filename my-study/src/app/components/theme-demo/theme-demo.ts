import { Component } from '@angular/core';
import { ThemeToggle } from './theme-toggle';
import { ThemeStatus } from './theme-status';

/** 演示区：把「改状态」和「读状态」的两个兄弟组件放在一起 */
@Component({
  selector: 'app-theme-demo',
  templateUrl: './theme-demo.html',
  styleUrl: './theme-demo.css',
  imports: [ThemeToggle, ThemeStatus],
})
export class ThemeDemo {}
