import { Ticket } from '../../models/ticket';

export type TicketFilter = 'all' | 'open' | 'new';

export function filterTickets(
  items: readonly Ticket[],
  mode: TicketFilter,
): Ticket[] {
  
  switch (mode) {
    case 'all':
      // Возвращаем копию исходного массива (чтобы не менять оригинал)
      return [...items];

    case 'open':
      // Оставляем все заявки, чей статус НЕ равен 'closed'
      return items.filter(ticket => ticket.status !== 'closed');

    case 'new':
      // Оставляем только те заявки, чей статус равен 'new'
      return items.filter(ticket => ticket.status === 'new');
      
    default:
      return [];
  }
}