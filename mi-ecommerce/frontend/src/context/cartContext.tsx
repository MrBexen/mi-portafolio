import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

// Información que guardaremos de cada producto en el carrito
export interface ProductoCarrito {
  id_producto: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

// Se define que información y funciones estarán disponibles
// para los componentes que utilicen el carrito
interface CartContextType {
  items: ProductoCarrito[];
}

//Creación de contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  // Estado que almacenará los productos del carrito.
  const [items, setItems] = useState<ProductoCarrito[]>([]);

  return (
    <CartContext.Provider value={{ items }}>{children}</CartContext.Provider>
  );
}
