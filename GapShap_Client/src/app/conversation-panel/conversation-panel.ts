import { Component, computed, inject } from '@angular/core';
import { ChatState } from '../shared/services/chat-state';

@Component({
  selector: 'app-conversation-panel',
  imports: [],
  templateUrl: './conversation-panel.html',
  styleUrl: './conversation-panel.css',
})
export class ConversationPanel {
  private chatState = inject(ChatState);
  selectedUser = this.chatState.selectedUser;

  title = computed(() => {
    return this.selectedUser()?.name || 'Select a user';
  });

  sendMessage(message: string) {
    console.log(`Attempting to send message: ${message}`);
    if (this.selectedUser()) {
      console.log(`Sending message to ${this.selectedUser()?.name}: ${message}`);
      // Here you would typically call a service to send the message
    } else {
      console.log('No user selected to send the message.');
    }
  }
}
