export type EventStatus = 'planned' | 'live' | 'done';

export interface FestivalEvent {
  id: number;
  title: string;
  format: string;
  stage: string;
  status: EventStatus;
}

export interface EventConcept {
  title: string;
  format: string;
}

export interface FestivalState {
  events: FestivalEvent[];
  conceptHistory: EventConcept[];
}

export type FestivalAction =
  | { type: 'ADD_EVENT'; payload: Omit<FestivalEvent, 'id' | 'status'> }
  | { type: 'TOGGLE_STATUS'; payload: number }
  | { type: 'DELETE_EVENT'; payload: number }
  | { type: 'ADD_CONCEPT'; payload: EventConcept }
  | { type: 'CLEAR_HISTORY' };
