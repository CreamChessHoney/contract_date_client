
'use client'

import Fillter from "./fillter";
import styled from "@emotion/styled";
import { useState } from "react";

const PlaceFillterBox = () => {
    const day: string[] = ["전체", "성수", "홍대", "강남", "잠실"];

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

export default PlaceFillterBox;

const FillterLayout = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`;
