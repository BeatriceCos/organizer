import { Card, PastWorkshop, TaskItem } from './models';

export const cards: Card[] = [
  {
    id: 'card-1',
    title: 'Workshop Scuole',
    description: 'Organizza il materiale per le attività scolastiche',
    screen: 'workshopScuole',
  },
  {
    id: 'card-2',
    title: 'Fiere',
    description: 'Organizza il materiale per eventi, fiere e stand',
    screen: 'workshopFiere',
  },
];

export const workshopScuoleItems: TaskItem[] = [
  { id: 'task-1ws', title: 'Dispositivi', assignee: 'Luca', assigneeSelection: 'Luca', quantity: null, notes: '', status: 'Assegnare', done: false },
  { id: 'task-2ws', title: 'Stampante', assignee: 'Sara', assigneeSelection: 'Sara', quantity: null, notes: '', status: 'Da iniziare', done: false },
  { id: 'task-3ws', title: 'Gadgets', assignee: 'Marta', assigneeSelection: 'Marta', quantity: null, notes: '', status: 'Da iniziare', done: false },
  {
    id: 'task-4ws',
    title: 'Deck PowerPoint',
    assignee: 'Sara',
    assigneeSelection: 'Sara',
    quantity: 1,
    notes: 'Deck per la presentazione del workshop',
    status: 'Da iniziare',
    done: false,
    deckTitle: 'Organizzazione Workshop Scuole',
    deckInfo: 'Slide con agenda, punti chiave, speaker e call-to-action.',
    deckMedia: '15 slide + video di presentazione incorporato',
  },
];

export const workshopFiereItems: TaskItem[] = [
  { id: 'task-1wf', title: 'Sedie', assignee: 'Davide', assigneeSelection: 'Davide', quantity: null, notes: '', status: 'Assegnare', done: false },
  { id: 'task-2wf', title: 'Gadgets', assignee: 'Elena', assigneeSelection: 'Elena', quantity: null, notes: '', status: 'Assegnare', done: false },
  { id: 'task-3wf', title: 'Proiettore', assignee: 'Riccardo', assigneeSelection: 'Riccardo', quantity: null, notes: '', status: 'Assegnare', done: false },
  {
    id: 'task-4wf',
    title: 'Deck PowerPoint',
    assignee: 'Marta',
    assigneeSelection: 'Marta',
    quantity: 1,
    notes: 'Deck per la fiera con materiali digitali.',
    status: 'Da iniziare',
    done: false,
    deckTitle: 'Presentazione Fiera Innovazione',
    deckInfo: 'Include overview stand, messaggi principali e richiamo ai video demo.',
    deckMedia: '12 slide + 2 video demo',
  },
];

export const pastWorkshopScuole: PastWorkshop[] = [
  {
    id: 'past-1ws',
    title: 'Workshop Scuole 2024',
    items: [
      { id: 'past-1ws-1', title: 'Tablet', assignee: 'Luca', assigneeSelection: 'Luca', quantity: 12, notes: 'Usati per le dimostrazioni', status: 'Completata', done: true },
      { id: 'past-1ws-2', title: 'Stampante', assignee: 'Sara', assigneeSelection: 'Sara', quantity: 1, notes: 'Verificare in sede', status: 'Completata', done: true },
      { id: 'past-1ws-3', title: 'Leaflet', assignee: 'Marta', assigneeSelection: 'Marta', quantity: 200, notes: 'Distribuiti agli studenti', status: 'Completata', done: true },
    ],
  },
  {
    id: 'past-2ws',
    title: 'Open Day Scuola',
    items: [
      { id: 'past-2ws-1', title: 'Proiettore', assignee: 'Davide', assigneeSelection: 'Davide', quantity: 1, notes: 'Audio-video centrale', status: 'Completata', done: true },
      { id: 'past-2ws-2', title: 'Sedie', assignee: 'Elena', assigneeSelection: 'Elena', quantity: 30, notes: 'Sala principale', status: 'Completata', done: true },
      { id: 'past-2ws-3', title: 'Poster', assignee: 'Riccardo', assigneeSelection: 'Riccardo', quantity: 15, notes: 'Appesi in corridoio', status: 'Completata', done: true },
    ],
  },
];

export const pastWorkshopFiere: PastWorkshop[] = [
  {
    id: 'past-1wf',
    title: 'Fiera Innovazione 2024',
    items: [
      { id: 'past-1wf-1', title: 'Stand modulari', assignee: 'Luca', assigneeSelection: 'Luca', quantity: 2, notes: 'Montaggio veloce', status: 'Completata', done: true },
      { id: 'past-1wf-2', title: 'Cuffie demo', assignee: 'Sara', assigneeSelection: 'Sara', quantity: 20, notes: 'Usate per prova audio', status: 'Completata', done: true },
      { id: 'past-1wf-3', title: 'Rollup', assignee: 'Marta', assigneeSelection: 'Marta', quantity: 4, notes: 'Esposizione graphic', status: 'Completata', done: true },
    ],
  },
  {
    id: 'past-2wf',
    title: 'Expo Tech Weekend',
    items: [
      { id: 'past-2wf-1', title: 'Tavoli', assignee: 'Davide', assigneeSelection: 'Davide', quantity: 6, notes: 'Area demo', status: 'Completata', done: true },
      { id: 'past-2wf-2', title: 'Kit materiali', assignee: 'Elena', assigneeSelection: 'Elena', quantity: 60, notes: 'Brochure e gadget', status: 'Completata', done: true },
      { id: 'past-2wf-3', title: 'Tablet', assignee: 'Riccardo', assigneeSelection: 'Riccardo', quantity: 10, notes: 'Controllare batteria', status: 'Completata', done: true },
    ],
  },
];
