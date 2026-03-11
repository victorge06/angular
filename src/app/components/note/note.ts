import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { INote } from '../../model/INote';

@Component({
  selector: 'app-note',
  standalone: true,
  templateUrl: './note.html',
  styleUrls: ['./note.css'],
})
export class Note implements OnInit {
  @Input() public note: INote = {
    id: -1,
    title: '',
    description: ''
  };

  @Output() editNote = new EventEmitter<INote>();
  @Output() removeNote = new EventEmitter<INote>();

  constructor() { }

  ngOnInit(): void { }

  public editNoteFn() {
    if (this.note.id == -1) return;
    this.editNote.emit(this.note);
  }

  public removeNoteFn() {
    if (this.note.id == -1) return;
    this.removeNote.emit(this.note);
  }
}
