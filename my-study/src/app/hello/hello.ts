import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  /** 父组件传入的名字，例如 <app-hello name="my-study" /> */
  name = input('Angular');

  // 创建一个 Signal，值为 0  响应式数据：变了，用到它的模板会自动更新

  clicks = signal(0);

  increment(): void {
    this.clicks.update((count) => count + 1);
  }
}
