
export enum TableStatus {
  DISPONIVEL = 'disponivel',
  EM_PREPARO = 'em_preparo',
  PRONTO = 'pronto', // Pedido finalizado pela cozinha, aguardando entrega
  OCUPADA = 'ocupada', // Pedido entregue / Mesa servida
  PAGAMENTO_PENDENTE = 'pagamento_pendente',
  PAGO = 'pago'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'drinks' | 'pasta' | 'dessert';
  image: string;
  highlights?: boolean;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Table {
  id_mesa: string;
  status: TableStatus;
  total_acumulado: number;
  lista_pedidos: OrderItem[];
  lastUpdate: number;
}
