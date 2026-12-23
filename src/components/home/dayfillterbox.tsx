
'use client'

import Fillter from "./fillter";
import { ticketDays } from "@/domain/tickets/catalog";
import styled from "@emotion/styled";

interface DayFillterBoxProps {
    value: string,
    onChange: (value: string) => void
}

const DayFillterBox = ({ value, onChange }: DayFillterBoxProps) => {
    return (
        <FillterLayout role="group" aria-label="날짜 필터">
            {["전체", ...ticketDays].map((item) => (
                <Fillter
                    key={item}
                    isCheck={item === value}
                    item={item.replace(".", "/")}
                    onClick={() => onChange(item)}
                />
            ))}
        </FillterLayout>
    );
};

export default DayFillterBox;

const FillterLayout = styled.div`
    display: flex;
    flex-direction : row;
    gap: 8px;
`;
