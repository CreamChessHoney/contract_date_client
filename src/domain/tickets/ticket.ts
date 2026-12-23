export interface TicketDetails {
    place: string;
    location: string;
    day?: string;
    time?: string;
    des: string;
    tags: string[];
    photo?: Blob | null;
}

export interface NewTicket extends TicketDetails {
    questions: string[];
}

export interface TicketEntry extends TicketDetails {
    id: string;
    // Tickets saved before custom questions were introduced have no questions field.
    questions?: string[];
    image?: { src: string; alt: string };
}

export interface TicketRepository {
    loadTickets(): Promise<TicketEntry[]>;
    saveTicket(ticket: NewTicket): Promise<TicketEntry>;
}

export type RegisterTicket = (ticket: NewTicket) => Promise<void>;
