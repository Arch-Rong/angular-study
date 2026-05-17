import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  effect,
  input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-demo',
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css',
})
export class LifecycleDemo
  implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy
{
  /** 父组件传入，用于观察「输入变化」 */
  readonly label = input('初始 label');



  private static instanceCount = 0;
  private readonly instanceId = ++LifecycleDemo.instanceCount;

  constructor() {
    this.log('constructor', '组件类被 new 出来（只执行一次）');

    // Signal input 变化用 effect 监听（现代写法，替代 ngOnChanges）
    effect(() => {
      this.log('effect(label)', `input 当前值: "${this.label()}"`);
    });
  }

  /** 仅在使用 @Input() 装饰器时触发；input() signal 请用 effect */
  ngOnChanges(changes: SimpleChanges): void {
    this.log('ngOnChanges', JSON.stringify(changes));
  }

  ngOnInit(): void {
    this.log('ngOnInit', '初始化：适合发请求、订阅（只执行一次）');
  }

  ngDoCheck(): void {
    this.log('ngDoCheck', '每次变更检测都会跑（别写重逻辑）');
  }

  ngAfterContentInit(): void {
    this.log('ngAfterContentInit', '投影内容 <ng-content> 已插入（只一次）');
  }

  ngAfterContentChecked(): void {
    this.log('ngAfterContentChecked', '投影内容检查完毕');
  }

  ngAfterViewInit(): void {
    this.log('ngAfterViewInit', '子视图已渲染，可安全访问 @ViewChild DOM');
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked', '子视图检查完毕');
  }

  ngOnDestroy(): void {
    this.log('ngOnDestroy', '组件销毁：取消订阅、清定时器');
  }

  private log(hook: string, detail: string): void {
    console.log(`[#${this.instanceId} LifecycleDemo] ${hook} → ${detail}`);
  }
}
