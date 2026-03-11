import { Component, ElementRef, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { INote } from '../../model/INote';
import { Notes } from '../../services/notes';

@Component({
  selector: 'app-form-note',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-note.html',
  styleUrl: './form-note.css',
})
export class FormNote {

  @ViewChild('title') title!: ElementRef;

  public form: FormGroup;

  constructor(private fb: FormBuilder,
    private noteS: Notes) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(4)]],
      description: ['']
    });
  }

  submit() {
    if (this.form.invalid) return;

    const newNote: INote = {
      title: this.form.value.title,
      description: this.form.value.description,
      id: Date.now()
    };

    this.noteS.createNote(newNote);
    this.form.reset();
  }
}
