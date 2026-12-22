import { DishStatus, MenuAction, MenuState } from '../types';

const nextStatusMap: Record<DishStatus, DishStatus> = {
  idea: 'cooking',
  cooking: 'ready',
  ready: 'idea',
};

export const menuReducer = (state: MenuState, action: MenuAction): MenuState => {
  switch (action.type) {
    case 'ADD_DISH': {
      const newDish = {
        id: Date.now(),
        status: 'idea' as const,
        ...action.payload,
      };
      return { ...state, dishes: [...state.dishes, newDish] };
    }
    case 'TOGGLE_STATUS':
      return {
        ...state,
        dishes: state.dishes.map((dish) =>
          dish.id === action.payload
            ? { ...dish, status: nextStatusMap[dish.status] }
            : dish
        ),
      };
    case 'DELETE_DISH':
      return {
        ...state,
        dishes: state.dishes.filter((dish) => dish.id !== action.payload),
      };
    case 'ADD_TOAST':
      return {
        ...state,
        toastHistory: [action.payload, ...state.toastHistory].slice(0, 3),
      };
    case 'CLEAR_HISTORY':
      return { ...state, toastHistory: [] };
    default:
      return state;
  }
};