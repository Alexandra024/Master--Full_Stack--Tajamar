import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { TrainForm } from './components/train-form/train-form';
import { TrainList } from './components/train-list/train-list';
import { TrainNamePipe } from './pipes/train-name.pipe';
import { TrainStatusPipe } from './pipes/train-status.pipe';

export interface Train {
  id: number;
  name: string;
  departure: Date;
  destination: string;
}

@Component({
  imports: [
    Header,
    TrainForm,
    TrainList,
    FormsModule,
    CommonModule,
    TrainStatusPipe,
    TrainNamePipe,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true,
})
export class AppComponent {
  trains: Train[] = [
    {
      id: 1,
      name: 'intercity express',
      departure: new Date('2025-01-15T08:30:00'),
      destination: 'Madrid',
    },
    {
      id: 2,
      name: 'regional commuter',
      departure: new Date('2025-01-15T10:45:00'),
      destination: 'Barcelona',
    },
    {
      id: 3,
      name: 'high speed train',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Sevilla',
    },
    {
      id: 4,
      name: 'night sleeper',
      departure: new Date('2025-01-16T23:30:00'),
      destination: 'Valencia',
    },
    {
      id: 5,
      name: 'freight carrier',
      departure: new Date('2025-01-15T04:00:00'),
      destination: 'Bilbao',
    },
  ];
}
