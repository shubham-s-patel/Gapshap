import { Component } from '@angular/core';
import { UserList } from "../features/users/components/user-list/user-list";

@Component({
  selector: 'app-sidebar',
  imports: [UserList],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

}
