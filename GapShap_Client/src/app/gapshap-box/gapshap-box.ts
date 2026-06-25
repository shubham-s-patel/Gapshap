import { Component, inject } from '@angular/core';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { ConversationPanel } from '../conversation-panel/conversation-panel';
import { ChatService } from '../features/services/chat-service';

@Component({
  selector: 'app-gapshap-box',
  imports: [Header, Sidebar, ConversationPanel],
  templateUrl: './gapshap-box.html',
  styleUrl: './gapshap-box.css',
})
export class GapshapBox {
  chatService = inject(ChatService);
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.chatService.startConnection();
    this.chatService.addMessageListener();
  }
}
