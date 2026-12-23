import styled from "@emotion/styled";

interface QuestionFieldProps {
    name: string;
    prompt: string;
    value: string;
    onChange: (name: string, value: string) => void;
    placeholder?: string;
    required?: boolean;
}

export default function QuestionField({
    name, prompt, value, onChange, placeholder = "입력하기", required,
}: QuestionFieldProps) {
    return (
        <QuestionRow>
            <span>{prompt}</span>
            <AnswerRow>
                <span aria-hidden="true">A.</span>
                <AnswerInput
                    name={name}
                    value={value}
                    placeholder={placeholder}
                    required={required}
                    onChange={event => onChange(name, event.target.value)}
                />
            </AnswerRow>
        </QuestionRow>
    );
}

const QuestionRow = styled.label`
    display: grid;
    gap: 6px;
    min-inline-size: 0;
    font-size: 13px;
    line-height: 1.4;
    font-weight: 400;
`;

const AnswerRow = styled.span`
    display: flex;
    align-items: center;
    gap: 8px;
`;

const AnswerInput = styled.input`
    flex: 1;
    min-inline-size: 0;
    border: 0;
    border-radius: 8px;
    padding: 3px 9px;
    background: var(--question-field-background);
    color: inherit;
    font: inherit;
    font-size: 16px;
    line-height: 1.25;

    &::placeholder {
        color: #e0ebdc;
        opacity: 1;
    }
`;
