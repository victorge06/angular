import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { Note } from './note';

@NgModule({
  imports: [
    CommonModule,
    Note
  ],
  exports: [
    Note
  ]
})
export class SharedModule { }
