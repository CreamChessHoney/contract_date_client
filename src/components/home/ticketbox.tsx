import styled from "@emotion/styled";
import type { TicketEntry } from "@/domain/tickets/ticket";
import Ticket from "./ticket";

export default function TicketBox({ tickets }: { tickets: TicketEntry[] }) {
    return (
        <TicketBoxLayout>
            {tickets.map(ticket => <Ticket key={ticket.id} data={ticket} />)}
        </TicketBoxLayout>
    );
}

const TicketBoxLayout = styled.div`
    margin-top: 4%;
    z-index: 0;
    width: 100%;
    flex: 1;
    min-height: 0;
    overflow-y: scroll;
    -ms-overflow-style: none;
    scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 4px 96px;

    & > article:not(:last-child) {
        --ticket-gap: 12px;
    }
`;
