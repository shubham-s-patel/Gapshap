import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';
import { ChatState } from '../../shared/services/chat-state';

export interface ChatMessage {
  messageId: string;
  senderId: string;
  content: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private hubConnection!: HubConnection;
  public messages$ = new BehaviorSubject<ChatMessage[]>([]);
  private http = inject(HttpClient);
  private chatState = inject(ChatState);
  private messages: ChatMessage[] = [];

  private apiUrl = 'https://localhost:7013'; // Replace with your actual API URL

  /**
   *
   */
  constructor() {}

  public startConnection = () => {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(`${this.apiUrl}/chatHub`)
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('Connection started'))
      .catch((err) => console.log('Error while starting connection: ' + err));
  };

  public addMessageListener = () => {
    this.hubConnection.on('RecieveMessage', (message: ChatMessage) => {
      this.messages.push(message);
      this.messages$.next(this.messages);

      console.log('Message received:', message);
    });
  };

  public sendMessage = (message: ChatMessage) => {
    // kya ye sahi hai. mujhe nhi pta ? to mujhe kon sa pta h bhul gyi mai ha vaise shi h aise hi tha
    return this.http.post<User[]>(`${this.apiUrl}/api/chat`, message);
  };

  public generateMessageId = (): string => {
    if (this.chatState.selectedUser() === null) {
      throw new Error('No user selected to send the message.');
    }

    return this.chatState.selectedUser()!.id + '-' + this.messages.length + 1; // Simple ID generation based on the number of messages
  };
}
