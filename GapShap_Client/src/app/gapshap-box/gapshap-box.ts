import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Sidebar } from "../sidebar/sidebar";
import { ConversationPanel } from "../conversation-panel/conversation-panel";

@Component({
  selector: 'app-gapshap-box',
  imports: [Header, Sidebar, ConversationPanel],
  templateUrl: './gapshap-box.html',
  styleUrl: './gapshap-box.css',
})
export class GapshapBox {

}
