import { Component, inject, signal } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { RouterOutlet } from '@angular/router';
import { Hello } from './hello/hello';
import { UserProfile } from './components/user-profile/user-profile';
import { LifecycleShell } from './components/lifecycle-demo/lifecycle-shell';
import { ThemeDemo } from './components/theme-demo/theme-demo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hello, UserProfile, LifecycleShell, ThemeDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-study');

  /** 应用启动时注入一次，触发 ThemeService 构造（同步 html data-theme） */
  private readonly _theme = inject(ThemeService);
}
