import styled from "@emotion/styled";

interface ChoicesProps {
    name: string;
    label: string;
    options: string[];
    value: string;
    onSelect?: (option: string) => void;
    isLocation?: boolean;
}

export default function Choices({ name, label, options, value, onSelect, isLocation }: ChoicesProps) {
    const Group = isLocation ? LocationGroup : TagGroup;
    return (
        <Group aria-label={label}>
            {options.map(option => (
                <ChoiceLabel key={option}>
                    <ChoiceInput
                        type="radio"
                        name={name}
                        value={option}
                        checked={onSelect ? option === value : undefined}
                        defaultChecked={onSelect ? undefined : option === value}
                        onChange={onSelect && (() => onSelect(option))}
                    />
                    <span>{isLocation ? option : `#${option}`}</span>
                </ChoiceLabel>
            ))}
        </Group>
    );
}

const ChoiceInput = styled.input`
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
`;

const ChoiceLabel = styled.label`
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    cursor: pointer;

    input:focus-visible + span {
        text-decoration: underline;
        text-underline-offset: 3px;
    }
`;

const TagGroup = styled.fieldset`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 12px;
    min-width: 0;
    border: 0;

    span {
        display: inline-flex;
        align-items: center;
        min-height: 15px;
        padding: 1px 8px;
        border-radius: 8px;
        background: #D79504;
        color: #611414;
        font-size: 9px;
        font-weight: 600;
    }

    input:checked + span {
        background: #FFBF00;
    }
`;

const LocationGroup = styled(TagGroup)`
    span,
    input:checked + span {
        padding: 0;
        border-radius: 0;
        background: transparent;
        color: #FFBF00;
        font-family: var(--font-hs);
        font-size: 24px;
        font-weight: 400;
        line-height: 1.2;
        transition: opacity 200ms ease-in-out;
    }

    input:not(:checked) + span {
        opacity: 0.4;
    }

    @media (prefers-reduced-motion: reduce) {
        span,
        input:checked + span {
            transition: none;
        }
    }
`;
