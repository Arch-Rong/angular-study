# Angular 学习路线（2026 · Angular 21）

> 面向 **现代 Angular**（Standalone、Signals、Zoneless、新控制流）。以 [angular.dev](https://angular.dev) 为准，版本以当前稳定版 **Angular 21** 为基准。

---

## 一、学习前准备

### 1.1 前置技能（必备）

| 领域 | 要求 |
|------|------|
| HTML / CSS | 能写语义化页面、Flex/Grid 基础布局 |
| JavaScript | ES6+：`const/let`、箭头函数、解构、模块 `import/export` |
| TypeScript | 类型、接口、泛型、类；Angular 全程使用 TS |
| 终端与 Git | 会用 npm/pnpm、基本 `git` 命令 |

> 若 Web 零基础，先完成 MDN 的 [HTML](https://developer.mozilla.org/zh-CN/docs/Learn/HTML)、[CSS](https://developer.mozilla.org/zh-CN/docs/Learn/CSS)、[JavaScript](https://developer.mozilla.org/zh-CN/docs/Learn/JavaScript) 入门，再回来学 Angular。

### 1.2 环境（Angular 21）

- **Node.js**：`^20.19.0` \| `^22.12.0` \| `^24.0.0`（推荐 LTS 22）
- **包管理器**：npm / pnpm / yarn 任选
- **编辑器**：VS Code / Cursor + [Angular Language Service](https://angular.dev/tools/language-service)

```bash
# 安装 CLI 并创建项目（v21 默认 zoneless + Vitest + Tailwind 可选）
npm install -g @angular/cli@latest
ng new my-app
cd my-app
ng serve
```

官方安装说明：[Installation](https://angular.dev/installation)

---

## 二、路线总览

```text
阶段 0  前置（HTML/CSS/TS）     约 1～2 周
阶段 1  官方互动教程            约 3～5 天
阶段 2  Essentials 核心概念    约 1 周
阶段 3  深入指南（按模块）      约 3～4 周
阶段 4  Angular 21 新特性      约 1～2 周（与阶段 3 可穿插）
阶段 5  工程化与质量            约 1～2 周
阶段 6  实战与进阶              持续
```

**原则**：先跟官方 **浏览器内教程** 和 **Essentials**，再读 In-depth Guides；新项目一律按 **Standalone + Signals + 新模板语法** 学，不要从 NgModule + `*ngIf` 老写法入门。

---

## 三、阶段 1：官方互动教程（入门）

**目标**：能改组件模板、样式，理解 Angular 应用的基本形状。

| 步骤 | 内容 | 链接 |
|------|------|------|
| 1 | Learn Angular 全系列（约 25 步，浏览器内编码） | [Start coding](https://angular.dev/tutorials/learn-angular) |
| 2 | 完成后看 Next steps | [Next steps](https://angular.dev/tutorials/learn-angular/25-next-steps) |
| 3 | 可选：Playground 随意试 | [Playground](https://angular.dev/playground) |

教程覆盖的典型主题（按官方步骤顺序推进即可）：

- 组件三件套：TypeScript 类、HTML 模板、CSS
- 模板绑定、事件、属性绑定
- `@if` / `@for` / `@switch`（**新控制流**，替代 `*ngIf` / `*ngFor`）
- 输入输出、`@Input` / `@Output`（或 signal inputs）
- 服务与依赖注入入门
- 路由基础

**验收**：能独立做一个多组件小页面（列表 + 详情 + 简单表单），并用 `ng serve` 本地跑起来。

---

## 四、阶段 2：Essentials（现代 Angular 骨架）

**目标**：掌握当前推荐的「默认写法」，与 v21 脚手架一致。

按 [Essentials](https://angular.dev/essentials) 顺序学习：

| 主题 | 要点 | 文档 |
|------|------|------|
| Components | Standalone 组件、`selector`、模板与样式 | [Components](https://angular.dev/essentials/components) |
| Signals | `signal`、`computed`、`effect`；细粒度响应式 | [Signals](https://angular.dev/essentials/signals) |
| Dependency injection | `inject()`、层级注入、providedIn | [DI](https://angular.dev/essentials/dependency-injection) |
| 模板与指令 | 内置控制流、管道、`@defer` 延迟加载视图 | [Templates](https://angular.dev/guide/templates) |

**验收**：用 **Signals** 管理状态，组件全部为 **standalone**，不写 NgModule。

---

## 五、阶段 3：In-depth Guides（系统深入）

**目标**：能开发中等复杂度的业务应用（列表、表单、API、路由）。

建议顺序与预估时间：

### 3.1 组件与模板（3～4 天）

- 组件生命周期、`ChangeDetectionStrategy.OnPush`
- 内容投影、`ng-content`、动态组件（按需）
- 文档：[Components](https://angular.dev/guide/components) · [Templates](https://angular.dev/guide/templates) · [Directives](https://angular.dev/guide/directives)

### 3.2 依赖注入（2～3 天）

- `providedIn: 'root'`、InjectionToken、多实例
- 函数式 `inject()` 与构造函数注入对比
- 文档：[Dependency Injection](https://angular.dev/guide/di)

### 3.3 路由（3～4 天）

- 路由配置、懒加载、`loadComponent`
- 路由守卫、Resolver、`withComponentInputBinding`
- 文档：[Routing](https://angular.dev/guide/routing)

### 3.4 HTTP 与数据（3～4 天）

- `HttpClient`（v21 根注入器默认提供）、拦截器、`resource()` API（了解）
- RxJS 基础：`Observable`、`async` 管道、与 Signals 的配合
- 文档：[HTTP Client](https://angular.dev/guide/http) · [Signals 指南](https://angular.dev/guide/signals)

### 3.5 表单（4～5 天）

学习顺序建议：

1. **Template-driven**（简单场景）→ [Forms overview](https://angular.dev/guide/forms)
2. **Reactive Forms**（复杂校验、企业项目常见）→ [Reactive forms](https://angular.dev/guide/forms/reactive-forms)
3. **Signal Forms**（v21 实验性，面向未来）→ [Signal Forms](https://angular.dev/guide/forms/signals/overview)

### 3.6 测试（2～3 天）

- 新项目默认 **Vitest**；老项目可能仍用 Karma/Jasmine
- 组件测试、`TestBed`、Testing Library 思路
- 文档：[Testing](https://angular.dev/guide/testing)

### 3.7 渲染与性能（按需，2～3 天）

- SSR / SSG、Hydration
- `NgOptimizedImage`、`@defer` 性能优化
- 文档：[SSR](https://angular.dev/guide/ssr)

**阶段验收**：完成一个 **CRUD 小应用**（路由 + HttpClient + 表单 + 列表筛选），带基础单元测试。

---

## 六、阶段 4：Angular 21 必学新特性

与官方 [v21 Release](https://angular.dev/events/v21) 和 [Roadmap](https://angular.dev/roadmap) 对齐。

| 特性 | 说明 | 学习动作 |
|------|------|----------|
| **Zoneless 默认** | 新项目不再默认依赖 `zone.js`；变更检测由 Signals + 显式标记驱动 | 阅读 zoneless 指南；理解 `provideZoneChangeDetection` 仅用于迁移老项目 |
| **Signal Forms** | 实验性 `@angular/forms/signals`，与 Reactive Forms 可渐进迁移 | 做 1 个登录/注册表单对比三种写法 |
| **Vitest** | 新脚手架默认测试运行器 | `ng test`，写 2～3 个组件/服务测试 |
| **Angular Aria** | 无样式、可访问的 headless 组件（Developer Preview） | [Angular Aria](https://angular.dev/guide/aria) 浏览 1～2 个模式 |
| **AI 开发** | MCP Server、Prompt 规则、与 IDE/Cursor 协作 | [Develop with AI](https://angular.dev/ai/develop-with-ai) |
| **HttpClient 默认可用** | 少一层 `provideHttpClient` 配置（仍建议理解拦截器） | 对照 v20→v21 迁移说明 |

**验收**：用 `ng new` 创建的项目能解释「为什么没有 zone.js」「状态为什么用 signal」。

---

## 七、阶段 5：工程化与最佳实践

| 主题 | 内容 | 文档 |
|------|------|------|
| CLI | `ng generate`、`ng build`、`ng update` | [CLI](https://angular.dev/tools/cli) |
| 结构 | 功能文件夹、Smart/Presentational 组件划分 | [Style Guide](https://angular.dev/style-guide) |
| 安全 | XSS、信任类型、模板安全 | [Security](https://angular.dev/best-practices/security) |
| 性能 | OnPush、Signals、`@defer`、懒加载路由 | [Performance](https://angular.dev/best-practices/runtime-performance) |
| 可访问性 | a11y、Angular Aria | [Accessibility](https://angular.dev/best-practices/a11y) |
| DevTools | 组件树、Profiler | [DevTools](https://angular.dev/tools/devtools) |

**验收**：项目能通过 `ng build --configuration production`，并有一份简短的 README（如何启动、测试、构建）。

---

## 八、阶段 6：实战项目建议

按难度递进，在本仓库 `angular-study` 中可逐个实现：

| 序号 | 项目 | 练到的能力 |
|------|------|------------|
| 1 | Todo / 备忘录 | Signals、组件通信、本地存储 |
| 2 | 天气 / 汇率查询 | HttpClient、错误处理、加载状态 |
| 3 | 后台管理雏形 | 路由、懒加载、守卫、Reactive Forms |
| 4 | 博客或文档站（可选 SSR） | `ng add @angular/ssr`、SEO、Hydration |
| 5 | 选一个开源 Angular 项目读 PR | 真实代码风格、RxJS + Signals 混用 |

---

## 九、推荐资源（持续更新）

### 官方（优先）

- 文档首页：https://angular.dev/overview
- 教程：https://angular.dev/tutorials/learn-angular
- 更新指南：https://angular.dev/update-guide
- 路线图：https://angular.dev/roadmap
- YouTube 官方课程：[Playlist](https://youtube.com/playlist?list=PL1w1q3fL4pmj9k1FrJ3Pe91EPub2_h4jF)

### 社区（选读）

- [Angular Blog](https://blog.angular.dev/)
- [DevLibrary · Angular](https://devlibrary.withgoogle.com/products/angular)
- 版本特性速览（第三方，发布季参考）：[Ninja Squad – Angular 21](https://blog.ninja-squad.com/2025/11/20/what-is-new-angular-21.0/)

### 与本仓库配合

```bash
# 在 angular-study 根目录为每个练习建子项目，例如：
ng new todo-app --directory projects/todo-app
ng new admin-app --directory projects/admin-app
```

---

## 十、学习检查清单

完成下列项即可认为「具备 Angular 21 初级～中级独立开发能力」：

- [ ] 能解释 Standalone 组件 vs 传统 NgModule 的差异（新项目只用前者）
- [ ] 熟练使用 `signal` / `computed` / `effect` 管理 UI 状态
- [ ] 模板使用 `@if`、`@for`、`@defer`，而非 legacy `*ngIf` / `*ngFor`
- [ ] 会用 `inject()` 获取服务，并配置路由懒加载
- [ ] 会用 Reactive Forms；了解 Signal Forms 实验 API
- [ ] 会写 Vitest 组件/服务测试
- [ ] 理解 zoneless 下变更检测的基本行为
- [ ] 能使用 `ng build` 产出生产包，并阅读官方 Security / Performance 要点

---

## 十一、建议周计划（业余 8～10 周）

| 周次 | 重点 |
|------|------|
| 1 | TS 复习 + 环境 + Learn Angular 教程 |
| 2 | Essentials 全篇 + 小练习页 |
| 3 | 组件、模板、Signals 深入 |
| 4 | 路由 + HttpClient + RxJS 基础 |
| 5 | Reactive Forms + 项目 1（Todo） |
| 6 | 项目 2（API 应用）+ 测试 |
| 7 | Angular 21 特性（zoneless、Signal Forms、Aria） |
| 8～10 | 项目 3（管理后台）+ SSR/性能选学 + 读官方 Roadmap |

---

*最后更新：2026-05 · 基于 Angular 21 与 [angular.dev](https://angular.dev) 文档结构整理。*
