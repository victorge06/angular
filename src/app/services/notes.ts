import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc } from '@angular/fire/firestore';
import { INote } from '../model/INote';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Notes {
  private firestore = inject(Firestore);
  private notesCollection = collection(this.firestore, 'notes');

  getNotesRealtime(): Observable<INote[]> {
    return collectionData(this.notesCollection, { idField: 'id' }) as Observable<INote[]>;
  }

  async createNote(newNote: INote) {
    try {
      await addDoc(this.notesCollection, { ...newNote });
    } catch (error) {
      console.error('Error creando nota:', error);
    }
  }

  async removeNote(id: string) {
    try {
      const docRef = doc(this.firestore, `notes/${id}`);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error eliminando nota:', error);
    }
  }
}
