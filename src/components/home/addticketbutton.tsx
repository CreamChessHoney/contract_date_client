
'use client'

import styled from "@emotion/styled";



const Addticketbutton = () => {
    return (
        <TicketLayout>

            <Place>티켓 추가하기</Place>

        </TicketLayout>
    )
}

export default Addticketbutton;


const TicketLayout = styled.section`
    width: 30%;
    aspect-ratio: 366 / 82;
    flex-shrink: 0;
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



const Place = styled.p`
    font-family: var(--font-hs);
    font-size: 12px;
    color: #FFBF00;
    width: 100%;
`;
