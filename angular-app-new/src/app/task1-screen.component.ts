import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PastWorkshop, TaskItem } from './models';
import { pastWorkshopScuole } from './data';

@Component({
  selector: 'app-1-screen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task1-screen.component.html',
  styleUrls: ['./task1-screen.component.css'],
})
export class Task1ScreenComponent {
  @Input() screen: 'workshopScuole' | 'workshopFiere' = 'workshopScuole';
  @Input() title = '';
  @Input() items: TaskItem[] = [];
  @Output() taskUpdated = new EventEmitter<TaskItem>();

  volunteerOptions = ['Luca', 'Sara', 'Marta', 'Davide', 'Elena', 'Riccardo', 'Nuovo volontario'];
  statusOptions = ['Assegnare', 'Da iniziare', 'In corso', 'Completata'];
  shareLink = '';
  pastWorkshops: PastWorkshop[] = pastWorkshopScuole;
  newWorkshopItems: Map<string, { title: string; quantity: string }> = new Map();



  onAssigneeSelectionChange(item: TaskItem, selection: string) {
    item.assigneeSelection = selection;
    if (selection !== 'Nuovo volontario') {
      item.assignee = selection;
    } else {
      item.assignee = '';
    }
  }

  updateStatus(item: TaskItem, value: TaskItem['status']) {
    item.status = value;
  }

  isDeckItem(item: TaskItem) {
    return item.title.toLowerCase().includes('deck powerpoint');
  }

  canConfirm() {
    return this.items.every((item) => {
      const baseReady = item.quantity !== null && item.assignee.trim().length > 0 && item.notes.trim().length > 0 && item.status !== 'Assegnare';
      if (!baseReady) {
        return false;
      }
      return !this.isDeckItem(item) || (String(item.deckTitle || '').trim().length > 0 && String(item.deckInfo || '').trim().length > 0 && String(item.deckMedia || '').trim().length > 0);
    });
  }

  statusClass(status: TaskItem['status']) {
    return {
      'status-da-assegnare': status === 'Assegnare',
      'status-da-iniziare': status === 'Da iniziare',
      'status-in-corso': status === 'In corso',
      'status-completata': status === 'Completata',
    };
  }

  generateShareLink() {
    const payload = {
      screen: this.screen,
      title: this.title,
      items: this.items,
    };
    const encoded = window.btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const baseUrl = window.location.href.split('?')[0];
    const prefix = baseUrl.endsWith('/') ? `${baseUrl}share` : `${baseUrl}/share`;
    this.shareLink = `${prefix}?share=${encodeURIComponent(encoded)}`;
  }

  copyShareLink() {
    if (!this.shareLink) {
      return;
    }
    navigator.clipboard.writeText(this.shareLink).catch(() => {
      // fallback left intentionally blank
    });
  }

  useWorkshopAsTemplate(workshop: PastWorkshop) {
    this.items = workshop.items.map((item) => ({
      ...item,
      id: `task-${Date.now()}-${Math.random()}`,
      quantity: item.quantity,
      notes: item.notes || '',
      status: 'Assegnare' as const,
      assigneeSelection: item.assignee,
    }));
    this.generateShareLink();
  }

  addNewItem(title: string, quantity: string) {
    if (!title.trim()) {
      return;
    }
    const newItem: TaskItem = {
      id: `task-${Date.now()}-${Math.random()}`,
      title: title.trim(),
      assignee: '',
      assigneeSelection: 'Luca',
      quantity: quantity ? parseInt(quantity) : null,
      notes: '',
      status: 'Assegnare',
      done: false,
    };
    this.items.push(newItem);
  }

  getNewItemTitle(workshopId: string): string {
    return this.newWorkshopItems.get(workshopId)?.title || '';
  }

  setNewItemTitle(workshopId: string, value: string) {
    if (!this.newWorkshopItems.has(workshopId)) {
      this.newWorkshopItems.set(workshopId, { title: '', quantity: '' });
    }
    this.newWorkshopItems.get(workshopId)!.title = value;
  }

  getNewItemQuantity(workshopId: string): string {
    return this.newWorkshopItems.get(workshopId)?.quantity || '';
  }

  setNewItemQuantity(workshopId: string, value: string) {
    if (!this.newWorkshopItems.has(workshopId)) {
      this.newWorkshopItems.set(workshopId, { title: '', quantity: '' });
    }
    this.newWorkshopItems.get(workshopId)!.quantity = value;
  }

  addNewItemToWorkshop(workshop: PastWorkshop) {
    const newData = this.newWorkshopItems.get(workshop.id);
    if (!newData || !newData.title.trim()) {
      return;
    }
    const newItem: TaskItem = {
      id: `task-${Date.now()}-${Math.random()}`,
      title: newData.title.trim(),
      assignee: '',
      assigneeSelection: 'Luca',
      quantity: newData.quantity ? parseInt(newData.quantity) : null,
      notes: '',
      status: 'Completata',
      done: true,
    };
    workshop.items.push(newItem);
    this.newWorkshopItems.delete(workshop.id);
  }
}
