'use client'

import styled from "@emotion/styled";

interface DayFillter {
    isCheck: boolean,
    item: string,
    onClick: () => void
}

const Fillter = ({ isCheck, item, onClick }: DayFillter) => {

    return (
        <FillterLayout isCheck={isCheck} onClick={onClick}>
            {item}
        </FillterLayout>
    )

}

export default Fillter;

const FillterLayout = styled.div<{
    isCheck: boolean,
}>`
    font-family: var(--font-pretendard);
    font-size: 9px;
    font-weight: 700;
    color: ${(props) => props.isCheck ? '#921D1D' : '#8F6B00'};
    border-radius: 8px;
    background-color: ${(props) => props.isCheck ? '#FFBF00' : 'none'};
    border: ${(props) => props.isCheck ? 'none' : '1px solid #8F6B00'};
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