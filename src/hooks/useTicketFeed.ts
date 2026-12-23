import { useEffect, useState } from "react";
import { allFilter, filterTickets } from "@/domain/tickets/catalog";
import type { RegisterTicket, TicketEntry, TicketRepository } from "@/domain/tickets/ticket";

export default function useTicketFeed(repository: TicketRepository, samples: TicketEntry[]) {
    const [day, setDay] = useState(allFilter);
    const [location, setLocation] = useState(allFilter);
    const [addedTickets, setAddedTickets] = useState<TicketEntry[]>([]);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        let active = true;
        repository.loadTickets().then(tickets => {
            if (!active) return;
            setAddedTickets(previous => {
                // Keep tickets registered while the initial read was pending.
                const existing = new Set(previous.map(ticket => ticket.id));
                return [...previous, ...tickets.filter(ticket => !existing.has(ticket.id))];
            });
        }).catch(() => {
            if (active) setLoadError(true);
        });
        return () => { active = false; };
    }, [repository]);

    const registerTicket: RegisterTicket = async ticket => {
        const entry = await repository.saveTicket(ticket);
        setAddedTickets(previous => [entry, ...previous.filter(item => item.id !== entry.id)]);
        setDay(allFilter);
        setLocation(allFilter);
    };

    const tickets = filterTickets([...addedTickets, ...samples], day, location);
    return { tickets, loadError, registerTicket, day, setDay, location, setLocation };
}
