'use client'
import styled from "@emotion/styled";

import { sampleTickets } from "@/data/tickets/sampletickets";
import { filterTickets } from "@/domain/tickets/catalog";
import type { TicketEntry } from "@/domain/tickets/ticket";
import Ticket from "./ticket";

interface TicketBoxProps {
    day: string,
    place: string,
    addedTickets?: TicketEntry[]
}

const TicketBox = ({ day, place, addedTickets = [] }: TicketBoxProps) => {
    const filteredData = filterTickets([...addedTickets, ...sampleTickets], day, place);

    return (
        <TicketBoxLayout>
            {filteredData.map((item) => (
                <Ticket key={item.id} data={item} />
            ))}
        </TicketBoxLayout>
    )
}

export default TicketBox;

const TicketBoxLayout = styled.div`
    margin-top : 4%;
    z-index : 0;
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
`
