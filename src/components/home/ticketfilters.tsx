import styled from "@emotion/styled";
import { allFilter, ticketDays } from "@/domain/tickets/catalog";

const dayOptions = [allFilter, ...ticketDays].map(value => ({ value, label: value.replace(".", "/") }));
const locationOptions = [allFilter, "성수", "홍대", "강남", "잠실"].map(value => ({ value, label: value }));

interface FilterGroupProps {
    label: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
}

function FilterGroup({ label, options, value, onChange }: FilterGroupProps) {
    return (
        <Group role="group" aria-label={label}>
            {options.map(option => (
                <FilterButton key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
                    {option.label}
                </FilterButton>
            ))}
        </Group>
    );
}

interface TicketFiltersProps {
    day: string;
    location: string;
    onDayChange: (day: string) => void;
    onLocationChange: (location: string) => void;
}

export default function TicketFilters({ day, location, onDayChange, onLocationChange }: TicketFiltersProps) {
    return (
        <Filters>
            <FilterGroup label="날짜 필터" options={dayOptions} value={day} onChange={onDayChange} />
            <FilterGroup label="지역 필터" options={locationOptions} value={location} onChange={onLocationChange} />
        </Filters>
    );
}

const Filters = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    gap: 2em;
`;

const Group = styled.div`
    display: flex;
    gap: 8px;

    &:last-child {
        flex-wrap: wrap;
    }
`;

const FilterButton = styled.button`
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
