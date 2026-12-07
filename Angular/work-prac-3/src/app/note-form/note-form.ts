import { Component, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { NoteService } from '../note.service'

@Component({
  selector: 'app-note-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './note-form.html',
  styleUrl: './note-form.css',
})
export class NoteFormComponent {
  private fb = inject(FormBuilder)
  private noteService = inject(NoteService)

  successMessage = ''
  errorMessage = ''

  noteForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    text: ['', [Validators.required, Validators.minLength(5)]],
  })

  get title() {
    return this.noteForm.controls.title
  }

  get text() {
    return this.noteForm.controls.text
  }

  onSubmit(): void {
    this.successMessage = ''
    this.errorMessage = ''

    if (this.noteForm.valid) {
      this.noteService.addNote(this.noteForm.getRawValue()).subscribe({
        next: () => {
          this.noteForm.reset()
          this.successMessage = 'Заметка создана'
        },
        error: () => {
          this.errorMessage = 'Не удалось создать заметку'
        },
      })
    } else {
      this.noteForm.markAllAsTouched()
    }
  }
}
