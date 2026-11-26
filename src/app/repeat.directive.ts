import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

interface RepeatContext<T> {
  $implicit: T;
  index: number;
}

/**
 * Повтор шаблона по списку.
 * {@code *appRepeat="let row of notes; trackBy: trackNote"} → входы {@code appRepeatOf} и {@code appRepeatTrackBy}.
 */
@Directive({
  selector: '[appRepeat]',
})
export class RepeatDirective<T> {
  static ngTemplateContextGuard<T>(
    dir: RepeatDirective<T>,
    ctx: unknown,
  ): ctx is RepeatContext<T> {
    return !!dir && ctx !== undefined;
  }

  private items: readonly T[] = [];
  private trackBy: (index: number, item: T) => unknown = (index) => index;

  constructor(
    private readonly templateRef: TemplateRef<RepeatContext<T>>,
    private readonly viewContainer: ViewContainerRef,
  ) {}

  @Input()
  set appRepeatOf(items: readonly T[] | null) {
    this.items = items ?? [];
    this.render();
  }

  @Input()
  set appRepeatTrackBy(trackBy: ((index: number, item: T) => unknown) | null) {
    this.trackBy = trackBy ?? ((index) => index);
    this.render();
  }

  private render(): void {
    this.viewContainer.clear();
    this.items.forEach((item, index) => {
      this.trackBy(index, item);
      this.viewContainer.createEmbeddedView(this.templateRef, {
        $implicit: item,
        index,
      });
    });
  }
}
