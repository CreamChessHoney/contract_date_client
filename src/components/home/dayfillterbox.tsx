
'use client'

import Fillter from "./fillter";
import styled from "@emotion/styled";
import { useState } from "react";

const DayFillterBox = () => {
    const day: string[] = ["전체", "12/24", "12/25"];

    const [days, setDay] = useState(day[0]);

    return (
        <FillterLayout>
            {day.map((item) => (
                <Fillter
                    key={item}
                    isCheck={item === days}
                    item={item}
                    onClick={() => setDay(item)}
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
