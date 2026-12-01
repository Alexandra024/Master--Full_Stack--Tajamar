import { DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from '../../directives/highlight.directive';
import { TrainNamePipe } from '../../pipes/train-name.pipe';
import { TrainStatusPipe } from '../../pipes/train-status.pipe';

@Component({
  imports: [
    DatePipe,
    FormsModule,
    HighlightDirective,
    NgClass,
    NgStyle,
    TrainNamePipe,
    TrainStatusPipe,
    UpperCasePipe,
  ],
  selector: 'app-train-list',
  styleUrl: './train-list.css',
  templateUrl: './train-list.html',
  standalone: true,
})
export class TrainList {
  @Input() trains: any[] = [];

  searchText = '';

  currentPage = 1;
  itemsPerPage = 5;

  get filteredTrains() {
    return this.trains.filter((train) =>
      train.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  editTrain(train: any) {
    console.log('Editar', train);
  }

  deleteTrain(id: number) {
    console.log('Eliminar', id);
  }

  get paginatedTrains() {
    const start = (this.currentPage - 1) * this.itemsPerPage;

    return this.filteredTrains.slice(start, start + this.itemsPerPage);
  }
}
