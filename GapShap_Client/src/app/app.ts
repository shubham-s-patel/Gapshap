import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GapshapBox } from './gapshap-box/gapshap-box';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GapshapBox],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('GapShap_Client');
}
