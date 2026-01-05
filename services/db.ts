
import { Table, TableStatus, OrderItem } from '../types';
import { TABLES_COUNT } from '../constants';

const DB_EVENT = 'mocha_flow_db_update';

class MockDB {
  private tables: Record<string, Table> = {};

  constructor() {
    const saved = localStorage.getItem('mocha_flow_tables');
    if (saved) {
      this.tables = JSON.parse(saved);
    } else {
      for (let i = 1; i <= TABLES_COUNT; i++) {
        const id = i.toString().padStart(2, '0');
        this.tables[id] = {
          id_mesa: id,
          status: TableStatus.DISPONIVEL,
          total_acumulado: 0,
          lista_pedidos: [],
          lastUpdate: Date.now()
        };
      }
      this.save();
    }
  }

  private save() {
    localStorage.setItem('mocha_flow_tables', JSON.stringify(this.tables));
    window.dispatchEvent(new CustomEvent(DB_EVENT, { detail: this.tables }));
  }

  getTable(id: string): Table | undefined {
    return this.tables[id];
  }

  getAllTables(): Table[] {
    return Object.values(this.tables).sort((a, b) => a.id_mesa.localeCompare(b.id_mesa));
  }

  addOrder(id: string, newItems: OrderItem[]) {
    const table = this.tables[id];
    if (!table) return;

    table.status = TableStatus.EM_PREPARO;
    table.lista_pedidos = [...table.lista_pedidos, ...newItems];
    table.total_acumulado = table.lista_pedidos.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    table.lastUpdate = Date.now();
    this.save();
  }

  markAsReady(id: string) {
    const table = this.tables[id];
    if (!table || table.status !== TableStatus.EM_PREPARO) return;
    table.status = TableStatus.PRONTO;
    table.lastUpdate = Date.now();
    this.save();
  }

  markAsServed(id: string) {
    const table = this.tables[id];
    if (!table || (table.status !== TableStatus.EM_PREPARO && table.status !== TableStatus.PRONTO)) return;
    table.status = TableStatus.OCUPADA;
    table.lastUpdate = Date.now();
    this.save();
  }

  requestPayment(id: string) {
    const table = this.tables[id];
    if (!table) return;
    table.status = TableStatus.PAGAMENTO_PENDENTE;
    table.lastUpdate = Date.now();
    this.save();
  }

  markAsPaid(id: string) {
    const table = this.tables[id];
    if (!table) return;
    table.status = TableStatus.PAGO;
    table.lastUpdate = Date.now();
    this.save();
  }

  confirmPayment(id: string) {
    const table = this.tables[id];
    if (!table) return;
    table.status = TableStatus.DISPONIVEL;
    table.lista_pedidos = [];
    table.total_acumulado = 0;
    table.lastUpdate = Date.now();
    this.save();
  }

  subscribe(callback: (tables: Record<string, Table>) => void) {
    const handler = (e: any) => callback(e.detail);
    window.addEventListener(DB_EVENT, handler);
    return () => window.removeEventListener(DB_EVENT, handler);
  }
}

export const db = new MockDB();
