import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user';
import { ChatState } from '../../../../shared/services/chat-state';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private userService = inject(UserService);
  private chatState = inject(ChatState);
  users = signal<User[]>([]);

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
      },
    });
  }

  onUserCardClick(user: User) {
    this.chatState.setSelectedUser(user);
    console.log('User card clicked', user);
  }
}
