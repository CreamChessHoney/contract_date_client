'use client'

import styled from "@emotion/styled";

interface DayFillter {
    isCheck: boolean,
    item: string,
    onClick: () => void
}

const Fillter = ({ isCheck, item, onClick }: DayFillter) => {

    return (
        <FillterLayout type="button" aria-pressed={isCheck} onClick={onClick}>
            {item}
        </FillterLayout>
    )

}

export default Fillter;

const FillterLayout = styled.button`
    font-family: var(--font-pretendard);
    font-size: 9px;
    font-weight: 700;
    color: #8F6B00;
    border-radius: 8px;
    background-color: transparent;
    border: 1px solid #8F6B00;
    &[aria-pressed="true"] {
        color: #921D1D;
        background-color: #FFBF00;
        border-color: transparent;
    }
    &:focus-visible {
        outline: 2px solid white;
        outline-offset: 2px;
    }
    display: inline-flex;
    height: 16px;
    padding: 6px;
    justify-content: center;
    align-items: center;
    white-space: nowrap;
    flex-shrink: 0;

    transition: all 0.3s ease-in-out;
    cursor: pointer;
`;
