
'use client'

import Fillter from "./fillter";
import styled from "@emotion/styled";

interface PlaceFillterBoxProps {
    value: string,
    onChange: (value: string) => void
}

const PlaceFillterBox = ({ value, onChange }: PlaceFillterBoxProps) => {
    const place: string[] = ["전체", "성수", "홍대", "강남", "잠실"];

    return (
        <FillterLayout role="group" aria-label="지역 필터">
            {place.map((item) => (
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

export default PlaceFillterBox;

const FillterLayout = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
`;
