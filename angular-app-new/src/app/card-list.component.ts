import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from './models';

@Component({
  selector: 'app-card-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.css'],
})
export class CardListComponent {
  @Input() cards: Card[] = [];
  @Output() cardSelected = new EventEmitter<Card>();

  select(card: Card) {
    this.cardSelected.emit(card);
  }
}
