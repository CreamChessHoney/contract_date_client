
'use client'

import Fillter from "./fillter";
import styled from "@emotion/styled";

interface DayFillterBoxProps {
    value: string,
    onChange: (value: string) => void
}

const DayFillterBox = ({ value, onChange }: DayFillterBoxProps) => {
    const day: string[] = ["전체", "12/24", "12/25"];

    return (
        <FillterLayout>
            {day.map((item) => (
                <Fillter
                    key={item}
                    isCheck={item === value}
                    item={item}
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
