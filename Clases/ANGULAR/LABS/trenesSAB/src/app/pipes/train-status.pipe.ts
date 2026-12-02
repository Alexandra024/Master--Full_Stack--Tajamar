import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trainStatus',
  standalone: true,
})
export class TrainStatusPipe implements PipeTransform {
  transform(departure: Date): string {
    const now = new Date('2025-01-14T20:00:00');

    return departure > now ? 'On Time' : 'Departed';
  }
}
