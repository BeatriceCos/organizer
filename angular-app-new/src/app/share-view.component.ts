import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskItem } from './models';

@Component({
  selector: 'app-share-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './share-view.component.html',
  styleUrls: ['./share-view.component.css'],
})
export class ShareViewComponent implements OnInit {
  title = '';
  items: TaskItem[] = [];
  screen: string | null = null;

  ngOnInit(): void {
    try {
      const params = new URLSearchParams(window.location.search);
      const encoded = params.get('share');
      if (!encoded) return;
      const decoded = decodeURIComponent(escape(window.atob(decodeURIComponent(encoded))));
      const payload = JSON.parse(decoded);
      if (payload) {
        this.screen = payload.screen || null;
        this.title = payload.title || '';
        this.items = payload.items || [];
      }
    } catch (e) {
      // ignore
    }
  }
}
