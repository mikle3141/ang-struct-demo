import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InlineBoardComponent } from './inline-board.component';
import { RepeatDirective } from './repeat.directive';
import { UnlessDirective } from './unless.directive';

interface Note {
  id: string;
  title: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, UnlessDirective, RepeatDirective, InlineBoardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Структурные директивы';
  hidden = false;
  user: string | null = 'Аня';
  item = 'поле компонента, не переменная цикла';
  catalog = ['селектор', 'микросинтаксис', 'локальная переменная'];
  notes: Note[] = [
    { id: 'of', title: 'Ключ of ведёт на appRepeatOf' },
    { id: 'track', title: 'Ключ trackBy ведёт на appRepeatTrackBy' },
  ];
  kind: 'note' | 'task' | 'other' = 'note';
  outletContext = {
    $implicit: { title: 'Строка из let- на ng-template' },
    index: 0,
  };

  toggleHidden(): void {
    this.hidden = !this.hidden;
  }

  clearUser(): void {
    this.user = this.user === null ? 'Аня' : null;
  }

  setKind(next: 'note' | 'task' | 'other'): void {
    this.kind = next;
  }

  trackItem(index: number, entry: string): string {
    return entry;
  }

  trackNote(index: number, note: Note): string {
    return note.id;
  }
}
