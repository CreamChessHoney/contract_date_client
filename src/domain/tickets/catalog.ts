import type { TicketEntry } from "./ticket";

export const ticketDays = ["12.24", "12.25"] as const;
export const allFilter = "전체";

export function filterTickets(tickets: TicketEntry[], day: string, location: string) {
    return tickets.filter(ticket =>
        (day === allFilter || ticket.day === day) &&
        (location === allFilter || ticket.location === location)
    );
}
