export type DishStatus = 'idea' | 'cooking' | 'ready';

export interface Dish {
  id: number;
  title: string;
  category: string;
  servings: number;
  status: DishStatus;
}

export interface ToastItem {
  text: string;
  pairing: string;
}

export interface MenuState {
  dishes: Dish[];
  toastHistory: ToastItem[];
}

export type MenuAction =
  | { type: 'ADD_DISH'; payload: Omit<Dish, 'id' | 'status'> }
  | { type: 'TOGGLE_STATUS'; payload: number }
  | { type: 'DELETE_DISH'; payload: number }
  | { type: 'ADD_TOAST'; payload: ToastItem }
  | { type: 'CLEAR_HISTORY' };