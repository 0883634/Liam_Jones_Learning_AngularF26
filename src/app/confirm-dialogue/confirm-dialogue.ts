import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-confirm-dialogue',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './confirm-dialogue.html',
  styleUrl: './confirm-dialogue.css',
})
export class ConfirmDialogue {
  data = inject<{ message: string }>(MAT_DIALOG_DATA);
}
