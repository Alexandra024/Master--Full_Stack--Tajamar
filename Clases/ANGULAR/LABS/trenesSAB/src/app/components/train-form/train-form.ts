import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-train-form',
  styleUrl: './train-form.css',
  templateUrl: './train-form.html',
})
export class TrainForm {
  @Output() addTrain = new EventEmitter<any>();

  train = {
    id: 0,
    name: '',
    departure: '',
    destination: '',
  };

  saveTrain() {
    const newTrain = {
      ...this.train,
      id: Date.now(),
      departure: new Date(this.train.departure),
    };

    this.addTrain.emit(newTrain);

    this.train = {
      id: 0,
      name: '',
      departure: '',
      destination: '',
    };
  }
}
