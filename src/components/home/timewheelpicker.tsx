import styled from "@emotion/styled";
import { useId, useLayoutEffect, useRef, useState } from "react";
import Modal, { type ModalHandle } from "../common/modal";

const rowHeight = 36;
const twoDigits = (value: number) => String(value).padStart(2, "0");

interface WheelProps {
    unit: "시" | "분";
    count: number;
    initial: number;
    value: number;
    onChange: (value: number) => void;
}

function Wheel({ unit, count, initial, value, onChange }: WheelProps) {
    const ref = useRef<HTMLDivElement>(null);
    const id = useId();
    // A closed dialog has no scrollable layout. Set the initial position
    // as soon as showModal() opens it, before the first gesture or keypress.
    useLayoutEffect(() => {
        const wheel = ref.current;
        if (!wheel) return;
        const dialog = wheel.closest("dialog");
        if (!dialog || dialog.open) {
            wheel.scrollTop = initial * rowHeight;
            return;
        }
        const observer = new MutationObserver(() => {
            if (!dialog.open) return;
            wheel.scrollTop = initial * rowHeight;
            observer.disconnect();
        });
        observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
        return () => observer.disconnect();
    }, [initial]);

    function select(index: number) {
        const next = Math.max(0, Math.min(count - 1, index));
        if (ref.current) ref.current.scrollTop = next * rowHeight;
        onChange(next);
    }

    return (
        <WheelList
            ref={ref}
            role="listbox"
            tabIndex={0}
            aria-label={unit}
            aria-activedescendant={`${id}-${value}`}
            onScroll={event => {
                const index = Math.round(event.currentTarget.scrollTop / rowHeight);
                onChange(Math.max(0, Math.min(count - 1, index)));
            }}
            onKeyDown={event => {
                switch (event.key) {
                    case "ArrowDown": select(value + 1); break;
                    case "ArrowUp": select(value - 1); break;
                    case "Home": select(0); break;
                    case "End": select(count - 1); break;
                    default: return;
                }
                event.preventDefault();
            }}
        >
            {Array.from({ length: count }, (_, index) => (
                <div key={index} id={`${id}-${index}`} role="option" aria-selected={value === index}
                    onClick={() => select(index)}>
                    {twoDigits(index)}{unit}
                </div>
            ))}
        </WheelList>
    );
}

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

    return (
        <Modal ref={modal} onClose={onClose} options={{
            title: `${label} 선택`,
            content: (
                <Wheels>
                    <Wheel unit="시" count={24} initial={initialHour} value={hour} onChange={setHour} />
                    <span aria-hidden="true">:</span>
                    <Wheel unit="분" count={60} initial={initialMinute} value={minute} onChange={setMinute} />
                </Wheels>
            ),
            primaryAction: { label: "적용", onClick: () => {
                onApply(`${twoDigits(hour)}:${twoDigits(minute)}`);
                modal.current?.dismiss();
            } },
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

const WheelList = styled.div`
    height: ${rowHeight * 3}px;
    overflow-y: auto;
    overscroll-behavior-y: contain;
    scroll-snap-type: y mandatory;
    scrollbar-width: none;
    border-radius: 8px;
    background: linear-gradient(to bottom, transparent 33.33%, #FFBF0026 33.33% 66.67%, transparent 66.67%);

    &::before, &::after {
        content: "";
        display: block;
        height: ${rowHeight}px;
    }
    [role="option"] {
        height: ${rowHeight}px;
        line-height: ${rowHeight}px;
        text-align: center;
        color: #FFFFFFA6;
        scroll-snap-align: center;
        cursor: pointer;
    }
    [aria-selected="true"] {
        color: #FFBF00;
        font-weight: 700;
    }
    &:focus-visible {
        outline: 2px solid #FFBF00;
    }
`;
