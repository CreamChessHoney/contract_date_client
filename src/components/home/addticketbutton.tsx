
'use client'

import styled from "@emotion/styled";
import { useRef, useState } from "react";
import Modal, { type ModalHandle } from "../common/modal";
import type { RegisterTicket } from "@/domain/tickets/ticket";
import AddTicketForm from "./addticketform";

const AddTicketButton = ({ onRegister }: { onRegister: RegisterTicket }) => {
    const [isOpen, setIsOpen] = useState(false);
    const modalRef = useRef<ModalHandle>(null);

    const dismiss = () => modalRef.current?.dismiss();

    return (
        <>
            <TicketLayout type="button" aria-haspopup="dialog" onClick={() => setIsOpen(true)}>
                <Place>티켓 추가하기</Place>
            </TicketLayout>
            {isOpen && (
                <Modal
                    ref={modalRef}
                    placement="bottom"
                    options={{
                        title: "티켓 추가하기",
                        hideTitle: true,
                        content: (
                            <AddTicketForm
                                onCancel={dismiss}
                                onRegister={async ticket => {
                                    const modal = modalRef.current;
                                    await onRegister(ticket);
                                    modal?.dismiss();
                                }}
                            />
                        ),
                    }}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default AddTicketButton;


const TicketLayout = styled.button`
    width: 30%;
    aspect-ratio: 366 / 82;
    flex-shrink: 0;
    min-height: 28px;
    border: 0;
    padding: 0;
    background: url("/assets/ticket_background.svg") center / 100% 100% no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 12px;
    overflow: hidden;
    flex-direction: row;
    box-sizing: border-box;

    position: relative;
    left: 44%;
    bottom: 2%;

    rotate: -8deg;

    cursor: pointer;

    :hover {
        transform: scale(1.02);
    }

    transition: all 0.2s ease-in-out;

`;



const Place = styled.span`
    font-family: var(--font-hs);
    font-size: 12px;
    color: #FFBF00;
    width: 100%;
`;
