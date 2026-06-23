import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChatState {
  selectedUser = signal<User | null>(null);

  setSelectedUser(user: User | null) {
    this.selectedUser.set(user);
  }
}
