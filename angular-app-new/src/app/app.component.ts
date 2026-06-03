import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cards, workshopScuoleItems, workshopFiereItems } from './data';
import { Card, TaskItem } from './models';
import { CardListComponent } from './card-list.component';
import { Task1ScreenComponent } from './task1-screen.component';
import { Task2ScreenComponent } from './task2-screen.component';
import { ShareViewComponent } from './share-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CardListComponent, Task1ScreenComponent, Task2ScreenComponent, ShareViewComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  isSharePath = false;
  cards: Card[] = cards;
  selectedCard: Card | null = null;
  workshopScuoleItems: TaskItem[] = [...workshopScuoleItems];
  workshopFiereItems: TaskItem[] = [...workshopFiereItems];

  selectCard(card: Card) {
    this.selectedCard = card;
  }

  ngOnInit(): void {
    const path = window.location.pathname || '';
    this.isSharePath = path.endsWith('/share') || path.includes('/share');

    try {
      const params = new URLSearchParams(window.location.search);
      const share = params.get('share');
      if (share) {
        const encoded = decodeURIComponent(share);
        // reverse of: window.btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
        const jsonStr = decodeURIComponent(escape(window.atob(encoded)));
        const payload = JSON.parse(jsonStr);
        if (payload && payload.screen) {
          const matched = this.cards.find((c) => c.screen === payload.screen) || null;
          this.selectedCard = matched;

          if (payload.screen === 'workshopScuole') {
            this.workshopScuoleItems = payload.items || this.workshopScuoleItems;
          } else if (payload.screen === 'workshopFiere') {
            this.workshopFiereItems = payload.items || this.workshopFiereItems;
          }
        }
      }
    } catch (e) {
      // ignore malformed share payload
      // console.warn('Invalid share payload', e);
    }
  }

  onTaskChange(updated: TaskItem) {
    if (this.selectedCard?.screen === 'workshopScuole') {
      this.workshopScuoleItems = this.workshopScuoleItems.map((item) =>
        item.id === updated.id ? { ...item, done: updated.done, assignee: updated.assignee } : item
      );
    } else if (this.selectedCard?.screen === 'workshopFiere') {
      this.workshopFiereItems = this.workshopFiereItems.map((item) =>
        item.id === updated.id ? { ...item, done: updated.done, assignee: updated.assignee } : item
      );
    }
  }

  backToCards() {
    this.selectedCard = null;
  }
}
