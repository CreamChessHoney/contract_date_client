import styled from "@emotion/styled";
import { useState } from "react";
import { ticketDays } from "@/domain/tickets/catalog";
import type { TicketSchedule } from "@/domain/tickets/registration";
import { compactField, FieldLabel, FieldTitle } from "./formstyles";
import TimeWheelPicker from "./timewheelpicker";

const timeLabels = { start: "시작 시각", end: "종료 시각" };
const timeFields = ["start", "end"] as const;

interface ScheduleFieldsProps {
    value: TicketSchedule;
    onChange: (value: TicketSchedule) => void;
}

export default function ScheduleFields({ value, onChange }: ScheduleFieldsProps) {
    const [editingTime, setEditingTime] = useState<"start" | "end" | null>(null);
    return (
        <>
            <Schedule>
                <FieldLabel>
                    <FieldTitle>날짜</FieldTitle>
                    <select required value={value.day} onChange={event => onChange({ ...value, day: event.target.value })}>
                        <option value="">선택</option>
                        {ticketDays.map(day => <option key={day} value={day}>{day.replace(".", "/")}</option>)}
                    </select>
                </FieldLabel>
                {timeFields.map(field => (
                    <FieldLabel key={field}>
                        <FieldTitle>{timeLabels[field]}</FieldTitle>
                        <button type="button" aria-haspopup="dialog" aria-label={`${timeLabels[field]} ${value[field] || "선택"}`}
                            onClick={() => setEditingTime(field)}>{value[field] || "선택"}</button>
                    </FieldLabel>
                ))}
            </Schedule>
            {editingTime && (
                <TimeWheelPicker
                    label={timeLabels[editingTime]}
                    value={value[editingTime]}
                    onApply={time => onChange({ ...value, [editingTime]: time })}
                    onClose={() => setEditingTime(null)}
                />
            )}
        </>
    );
}

const Schedule = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 0.65fr) repeat(2, minmax(0, 1fr));
    gap: 8px;

    button, select {
        ${compactField}
        min-width: 0;
        min-height: 32px;
        text-align: start;
        cursor: pointer;
        &:focus-visible {
            outline: 2px solid #FFBF00;
            outline-offset: 1px;
        }
    }

    @media (max-width: 380px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        label:first-child {
            grid-column: 1 / -1;
        }
    }
`;
