import { Pipe, PipeTransform } from '@angular/core';
import { IEvent } from '../models/event.interface';

@Pipe({
  name: 'eventFilter',
  standalone: true
})
export class EventFilterPipe implements PipeTransform {
  transform(events: IEvent[], searchTerm: string): IEvent[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return events;
    }

    const term = searchTerm.toLowerCase();
    return events.filter(event =>
      event.title.toLowerCase().includes(term) ||
      event.description.toLowerCase().includes(term)
    );
  }
}
