Проект лежит в `/media/Apacer1Tb/work26/angular-examples/ang-struct-demo`. Это Angular 19 standalone-приложение для демонстрации структурных директив: встроенных `*ngIf` / `*ngFor` / `*ngSwitch` и своих `*appUnless` / `*appRepeat`.

Запуск:

```
cd /media/Apacer1Tb/work26/angular-examples/ang-struct-demo
npm install
npm start
```

Откройте http://localhost:4200. Кнопки переключают `*appUnless`, `*ngIf` и `[ngSwitch]`. Список «вне цикла» показывает поле `item`, а пункты `*ngFor` — локальную переменную с тем же именем.

Что смотреть в IDE плагином Angular. Основной шаблон — `src/app/app.component.html`.

- `*appUnless` ведёт на селектор `[appUnless]` в `unless.directive.ts`. Имя `hidden` в значении ведёт на поле `AppComponent`. Ключ `else` ведёт на `@Input() appUnlessElse`. Слово `spare` — ссылка на шаблон `#spare`; плагин не резолвит template reference variables.
- `*ngIf="user as chosen"`: `user` ведёт на поле. Внутри абзаца `chosen` ведёт на `as chosen`, а не на другое объявление. `*ngIf`, `*ngFor`, `*ngSwitchCase` и `*ngSwitchDefault` не помечаются неизвестными, хотя их классы лежат в `node_modules` и в индекс проекта не входят.
- В `*ngFor="let item of catalog; trackBy: trackItem; let i = index"` имя `catalog` ведёт на поле, `trackItem` — на метод. `{{ item }}` внутри цикла ведёт на `let item` и перекрывает поле `item`. То же `{{ item }}` в первом абзаце ведёт на поле. `ng-container` и `ng-template` не ищутся как селекторы компонентов.
- `*appRepeat="let row of notes; trackBy: trackNote"`: ключ `of` ведёт на `@Input() appRepeatOf`, ключ `trackBy` — на `@Input() appRepeatTrackBy`, `notes` и `trackNote` — на члены `AppComponent`. Find Usages по `appRepeatOf` находит ключ `of` и в этом HTML, и во inline-шаблоне.
- В блоке `ng-template` атрибуты `let-row` и `let-i` объявляют локальные имена. `{{ row }}` внутри шаблона ведёт на `let-row`. `outletContext` в `*ngTemplateOutlet` ведёт на поле.
- `[ngSwitch]="kind"` ведёт на поле `kind`. `setKind` в обработчиках кнопок ведёт на метод.

`inline-board.component.ts` повторяет `*appUnless`, `*appRepeat` и `*ngFor` внутри `` template: `...` ``. `{{ item }}` в цикле ведёт на `let item` этого шаблона. Поле `item` класса `InlineBoardComponent` видно только вне цикла. `collapsed`, `lines` и `trackLine` резолвятся в этот класс, а не в `AppComponent`.

`src/app/unknown-structural.sample.html` не подключён как шаблон компонента. В нём `*noSuchDir` даёт предупреждение, а `*ngIf`, `*ngFor` и `*appUnless` — нет.
