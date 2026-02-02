import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IEvent } from '../models/event.interface';
import { EventFilterPipe } from '../pipes/event-filter.pipe';

@Component({
  selector: 'app-events-show',
  standalone: true,
  imports: [CommonModule, FormsModule, EventFilterPipe],
  templateUrl: './events-show.component.html',
  styleUrl: './events-show.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventsShowComponent {
  events: IEvent[] = [
    {
      title: 'Evento Deportivo',
      description: 'Partido de fútbol emocionante entre dos grandes equipos.\nNo te lo pierdas en directo.',
      image: 'eventoDeportivo.png',
      price: 25.50,
      date: '2025-03-15'
    },
    {
      title: 'Concierto Rock',
      description: 'Concierto en vivo con las mejores bandas de rock del momento.\nMúsica en vivo toda la noche.',
      image: 'eventoRock.png',
      price: 45.00,
      date: '2025-04-20'
    }
  ];

  search: string = '';
  newEvent: IEvent = {
    title: '',
    description: '',
    image: '',
    price: 0,
    date: ''
  };

  orderDate() {
    this.search = '';
    this.events.sort((a, b) => a.date.localeCompare(b.date));
  }

  orderPrice() {
    this.search = '';
    this.events.sort((a, b) => a.price - b.price);
  }

  addEvent() {
    if (this.newEvent.title.trim()) {
      this.events.push({ ...this.newEvent });
      this.newEvent = {
        title: '',
        description: '',
        image: '',
        price: 0,
        date: ''
      };
    }
  }

  changeImage(fileInput: HTMLInputElement) {
    if (!fileInput.files || fileInput.files.length === 0) {
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(fileInput.files[0]);
    reader.addEventListener('loadend', () => {
      this.newEvent.image = reader.result as string;
    });
  }
}
