import { Component, inject, OnInit } from '@angular/core'
import { Note, NoteService } from '../note.service'

@Component({
  selector: 'app-notes-list',
  standalone: true,
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.css',
})
export class NotesListComponent implements OnInit {
  private noteService = inject(NoteService)

  notes: Note[] = []
  isLoading = true
  errorMessage = ''

  ngOnInit(): void {
    this.noteService.getNotes().subscribe({
      next: (data) => {
        this.notes = data
        this.isLoading = false
      },
      error: () => {
        this.errorMessage = 'Не удалось загрузить заметки. Проверьте, запущен ли json-server.'
        this.isLoading = false
      },
    })
  }

  remove(id: number): void {
    this.errorMessage = ''
    this.noteService.deleteNote(id).subscribe({
      next: () => {
        this.notes = this.notes.filter((note) => note.id !== id)
      },
      error: () => {
        this.errorMessage = 'Не удалось удалить заметку. Проверьте, запущен ли json-server.'
      },
    })
  }
}
