import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventsShowComponent } from './components/events-show.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EventsShowComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
