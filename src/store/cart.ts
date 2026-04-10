import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedOptions: Record<string, string>;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, selectedOptions: Record<string, string>) => void;
  updateQuantity: (productId: string, selectedOptions: Record<string, string>, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (i) => i.productId === item.productId && JSON.stringify(i.selectedOptions) === JSON.stringify(item.selectedOptions)
          );
          if (existingItemIndex >= 0) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += item.quantity;
            return { items: newItems };
          }
          return { items: [...state.items, item] };
        });
      },
      removeItem: (productId, selectedOptions) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && JSON.stringify(i.selectedOptions) === JSON.stringify(selectedOptions))
          ),
        }));
      },
      updateQuantity: (productId, selectedOptions, quantity) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && JSON.stringify(i.selectedOptions) === JSON.stringify(selectedOptions)
              ? { ...i, quantity }
              : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'dqhair-cart',
    }
  )
);
