import { Component, computed, inject } from '@angular/core';
import { ChatState } from '../shared/services/chat-state';
import { ChatMessage, ChatService } from '../features/services/chat-service';

@Component({
  selector: 'app-conversation-panel',
  imports: [],
  templateUrl: './conversation-panel.html',
  styleUrl: './conversation-panel.css',
})
export class ConversationPanel {
  private chatState = inject(ChatState);
  private chatService = inject(ChatService);
  selectedUser = this.chatState.selectedUser;

  title = computed(() => {
    return this.selectedUser()?.name || 'Select a user';
  });

  sendMessage(text: string) {
    console.log(`Attempting to send message: ${text}`);
    if (this.selectedUser()) {
      const message: ChatMessage = {
        messageId: this.chatService.generateMessageId(),
        senderId: 'currentUserId', // Replace with actual current user ID
        content: text,
        timestamp: new Date(),
      };
      console.log(`Sending message to ${this.selectedUser()?.name}: ${message}`);
      this.chatService.sendMessage(message).subscribe({
        next: (response) => {
          console.log('Message sent successfully:', response);
        },
        error: (error) => {
          console.error('Error sending message:', error);
        },
      });
      // Here you would typically call a service to send the message
    } else {
      console.log('No user selected to send the message.');
    }
  }
}
