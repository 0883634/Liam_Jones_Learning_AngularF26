import { Directive, Input, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
    '[style.backgroundColor]': "active() ? (color() || '#d6ecff') : ''",
  },
  standalone: true,
})
export class Highlight {
  color = input('', {
    alias: 'appHighlight',
  });

  protected active = signal(false);
}
