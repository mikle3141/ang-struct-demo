import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RepeatDirective } from './repeat.directive';
import { UnlessDirective } from './unless.directive';

@Component({
  selector: 'app-inline-board',
  imports: [CommonModule, UnlessDirective, RepeatDirective],
  template: `
    <section>
      <h2>Тот же разбор во inline-шаблоне</h2>
      <button type="button" (click)="toggle()">
        {{ collapsed ? 'Развернуть' : 'Свернуть' }}
      </button>
      <p *appUnless="collapsed; else inlineSpare">Inline-блок открыт.</p>
      <ng-template #inlineSpare>
        <p>Inline-блок свёрнут.</p>
      </ng-template>
      <ul>
        <li *appRepeat="let row of lines; trackBy: trackLine">{{ row }}</li>
      </ul>
      <p>Поле этого класса: {{ item }}</p>
      <p>
        <ng-container *ngFor="let item of lines; let i = index">
          <span>{{ i }}: {{ item }} </span>
        </ng-container>
      </p>
    </section>
  `,
})
export class InlineBoardComponent {
  collapsed = false;
  item = 'поле inline-компонента, не переменная цикла';
  lines = ['of', 'let', 'else'];

  toggle(): void {
    this.collapsed = !this.collapsed;
  }

  trackLine(index: number, line: string): string {
    return line;
  }
}
