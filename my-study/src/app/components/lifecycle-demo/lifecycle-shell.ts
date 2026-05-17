import { Component, signal } from '@angular/core';
import { LifecycleDemo } from './lifecycle-demo';

@Component({
  selector: 'app-lifecycle-shell',
  templateUrl: './lifecycle-shell.html',
  styleUrl: './lifecycle-shell.css',
  imports: [LifecycleDemo],
})
export class LifecycleShell {
  readonly showChild = signal(true);
  readonly label = signal('A');

  toggleChild(): void {
    this.showChild.update((v) => !v);
    console.log('[LifecycleShell] 切换挂载, showChild =', !this.showChild());
  }

  nextLabel(): void {
    const next = this.label() === 'A' ? 'B' : 'A';
    this.label.set(next);
    console.log('[LifecycleShell] 修改 label →', next);
  }
}
