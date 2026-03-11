import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../components/note/SharedModule';
import { Notes } from '../../services/notes';
import { Observable } from 'rxjs';
import { INote } from '../../model/INote';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, FormsModule, SharedModule],
  templateUrl: './inicio.html',
})
export class Inicio implements OnInit {
  public color: string = '#ffffff';
  public page: string = 'Inicio';
  public notes$!: Observable<INote[]>;

  constructor(private noteS: Notes) { }

  ngOnInit() {
    this.notes$ = this.noteS.getNotesRealtime();
  }

  refresh() {
    location.reload();
  }

  public removingNote(note: INote) {
    const id = String(note.id);
    this.noteS.removeNote(id);
  }

  public editingNote($event: INote) {
    console.log('Editando nota', $event);
  }

  trackByNotes(index: number, item: INote) {
    return item.id;
  }
}
