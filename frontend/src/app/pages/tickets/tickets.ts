import { Component, computed, signal } from '@angular/core';
import { DEMO_TICKETS } from '../../data/demo-tickets';
import { TicketStatus } from '../../models/ticket';
import { filterTickets, TicketFilter } from '../../features/tickets/filter-tickets';

@Component({
  selector: 'app-tickets',
  standalone: true,
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {
  readonly tickets = signal(DEMO_TICKETS);
  readonly filter = signal<TicketFilter>('all');
  
  // НОВОЕ: сигнал для строки поиска
  readonly searchQuery = signal('');

  // ОБНОВЛЕНО: теперь учитываем и режим (кнопки), и поиск
  readonly visibleTickets = computed(() => {
    // 1. Фильтруем по статусу (all / open / new)
    let result = filterTickets(this.tickets(), this.filter());
    
    // 2. Получаем поисковый запрос, убираем пробелы по краям и приводим к нижнему регистру
    const query = this.searchQuery().trim().toLowerCase();
    
    // 3. Если поиск не пустой — фильтруем по названию
    if (query) {
      result = result.filter(ticket => 
        ticket.title.toLowerCase().includes(query)
      );
    }
    
    return result;
  });

  readonly statusLabels: Record<TicketStatus, string> = {
    new: 'Новая', in_progress: 'В работе', closed: 'Закрыта',
  };

  setFilter(mode: TicketFilter): void {
    this.filter.set(mode);
  }

  // НОВОЕ: обработчик ввода текста в поле поиска
  updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }
}