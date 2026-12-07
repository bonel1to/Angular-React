import { Routes } from '@angular/router'
import { HomeComponent } from './home/home'
import { NotesListComponent } from './notes-list/notes-list'
import { NoteFormComponent } from './note-form/note-form'

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Главная' },
  { path: 'notes', component: NotesListComponent, title: 'Заметки' },
  { path: 'create', component: NoteFormComponent, title: 'Создать заметку' },
  { path: '**', redirectTo: '' },
]
