import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

/**
 * Показывает шаблон, когда условие ложно.
 * Микросинтаксис: {@code *appUnless="hidden; else spare"} → {@code appUnless} и {@code appUnlessElse}.
 */
@Directive({
  selector: '[appUnless]',
})
export class UnlessDirective {
  private condition = false;
  private elseTemplate: TemplateRef<unknown> | null = null;
  private rendered: 'main' | 'else' | null = null;

  constructor(
    private readonly templateRef: TemplateRef<unknown>,
    private readonly viewContainer: ViewContainerRef,
  ) {}

  @Input()
  set appUnless(condition: boolean) {
    this.condition = condition;
    this.render();
  }

  @Input()
  set appUnlessElse(template: TemplateRef<unknown> | null) {
    this.elseTemplate = template;
    this.render();
  }

  private render(): void {
    const next = this.condition ? (this.elseTemplate ? 'else' : null) : 'main';
    if (next === this.rendered) {
      return;
    }
    this.viewContainer.clear();
    this.rendered = next;
    if (next === 'main') {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else if (next === 'else' && this.elseTemplate) {
      this.viewContainer.createEmbeddedView(this.elseTemplate);
    }
  }
}
