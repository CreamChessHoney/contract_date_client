import styled from "@emotion/styled";
import { useRef, useState } from "react";
import Modal, { type ModalHandle } from "@/components/common/modal";
import TimeWheel from "./timewheel";

interface TimeWheelPickerProps {
    label: string;
    value: string;
    onApply: (time: string) => void;
    onClose: () => void;
}

export default function TimeWheelPicker({ label, value, onApply, onClose }: TimeWheelPickerProps) {
    const [initialHour, initialMinute] = (value || "09:00").split(":").map(Number);
    const [hour, setHour] = useState(initialHour);
    const [minute, setMinute] = useState(initialMinute);
    const modal = useRef<ModalHandle>(null);

    function apply() {
        onApply(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
        modal.current?.dismiss();
    }

    return (
        <Modal ref={modal} onClose={onClose} options={{
            title: `${label} 선택`,
            content: (
                <Wheels>
                    <TimeWheel unit="시" count={24} initial={initialHour} value={hour} onChange={setHour} />
                    <span aria-hidden="true">:</span>
                    <TimeWheel unit="분" count={60} initial={initialMinute} value={minute} onChange={setMinute} />
                </Wheels>
            ),
            primaryAction: { label: "적용", onClick: apply },
            secondaryAction: { label: "취소" },
        }} />
    );
}

const Wheels = styled.div`
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 8px;
    color: #FFBF00;
    font-variant-numeric: tabular-nums;
`;
