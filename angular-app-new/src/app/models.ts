export interface Card {
  id: string;
  title: string;
  description: string;
  screen: 'workshopScuole' | 'workshopFiere';
}

export interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  assigneeSelection: string;
  quantity: number | null;
  notes: string;
  status: 'Assegnare' | 'Da iniziare' | 'In corso' | 'Completata';
  done: boolean;
  deckTitle?: string;
  deckInfo?: string;
  deckMedia?: string;
}

export interface PastWorkshop {
  id: string;
  title: string;
  items: TaskItem[];
}
