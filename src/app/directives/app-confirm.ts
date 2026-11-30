import { Directive, input, output } from '@angular/core';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogue } from '../confirm-dialogue/confirm-dialogue';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmAction()',
  },
  standalone: true,
})
export class AppConfirm {
  private dialog = inject(MatDialog);
  message = input('Are you sure?', {
    alias: 'appConfirm',
  });

  confirmed = output<void>();

  confirmAction(): void {
    this.dialog
      .open(ConfirmDialogue, {
        data: {
          message: this.message(),
        },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.confirmed.emit();
        }
      });
  }
}
