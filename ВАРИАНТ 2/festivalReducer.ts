import { EventStatus, FestivalAction, FestivalState } from '../types';

const nextStatusMap: Record<EventStatus, EventStatus> = {
  planned: 'live',
  live: 'done',
  done: 'planned',
};

export const festivalReducer = (state: FestivalState, action: FestivalAction): FestivalState => {
  switch (action.type) {
    case 'ADD_EVENT': {
      const newEvent = {
        id: Date.now(),
        status: 'planned' as const,
        ...action.payload,
      };
      return { ...state, events: [...state.events, newEvent] };
    }
    case 'TOGGLE_STATUS':
      return {
        ...state,
        events: state.events.map((event) =>
          event.id === action.payload
            ? { ...event, status: nextStatusMap[event.status] }
            : event
        ),
      };
    case 'DELETE_EVENT':
      return {
        ...state,
        events: state.events.filter((event) => event.id !== action.payload),
      };
    case 'ADD_CONCEPT':
      return {
        ...state,
        conceptHistory: [action.payload, ...state.conceptHistory].slice(0, 3),
      };
    case 'CLEAR_HISTORY':
      return { ...state, conceptHistory: [] };
    default:
      return state;
  }
};