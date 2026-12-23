import styled from "@emotion/styled";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { maxQuestions, minQuestions, parseTicketQuestions } from "@/domain/tickets/registration";
import {
    FieldLabel, FieldTitle, FormBody, FormFooter, FormHeader, FormLayout,
    PrimaryButton, SecondaryButton, TextInput, TicketDivider,
} from "./formstyles";

interface TicketQuestionsFormProps {
    active: boolean;
    onBack: () => void;
    onCancel: () => void;
    onRegister: (questions: string[]) => Promise<void>;
}

export default function TicketQuestionsForm({ active, onBack, onCancel, onRegister }: TicketQuestionsFormProps) {
    const [rows, setRows] = useState<number[]>([0]);
    const nextId = useRef(1);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(false);

    useEffect(() => {
        if (active) headingRef.current?.focus();
    }, [active]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!active || saving) return;
        const fields = new FormData(event.currentTarget);
        const questions = parseTicketQuestions(fields.getAll("question").map(String));
        if (!questions) return;

        setSaving(true);
        setSaveError(false);
        try {
            await onRegister(questions);
        } catch {
            setSaving(false);
            setSaveError(true);
        }
    }

    function addQuestion() {
        const id = nextId.current++;
        setRows(previous => [...previous, id]);
    }

    return (
        <FormLayout hidden={!active} onSubmit={handleSubmit}>
            <QuestionFields disabled={!active || saving}>
                <FormHeader>
                    <QuestionHeading ref={headingRef} tabIndex={-1}>사전질문 추가</QuestionHeading>
                    <p>지원자에게 묻고 싶은 질문을 {minQuestions}개 이상, 최대 {maxQuestions}개까지 작성해 주세요.</p>
                </FormHeader>
                <TicketDivider aria-hidden="true" />
                <FormBody>
                    {rows.map((id, index) => (
                        <QuestionRow key={id}>
                            <FieldLabel>
                                <FieldTitle>질문 {index + 1}</FieldTitle>
                                <QuestionInput name="question" placeholder="질문을 입력해주세요" required pattern={".*\\S.*"} />
                            </FieldLabel>
                            <SecondaryButton
                                type="button"
                                aria-label={`질문 ${index + 1} 삭제`}
                                disabled={rows.length <= minQuestions}
                                onClick={() => setRows(rows.filter(row => row !== id))}
                            >삭제</SecondaryButton>
                        </QuestionRow>
                    ))}
                    <AddQuestionButton type="button" disabled={rows.length >= maxQuestions} onClick={addQuestion}>
                        + 질문 추가
                    </AddQuestionButton>
                </FormBody>
            </QuestionFields>
            <FormFooter>
                {saveError && <span role="alert">티켓을 저장하지 못했어요. 브라우저 저장 공간을 확인하고 다시 시도해주세요.</span>}
                <PrimaryButton type="submit" disabled={saving}>등록하기</PrimaryButton>
                <SecondaryButton type="button" disabled={saving} onClick={() => {
                    setSaveError(false);
                    onBack();
                }}>이전</SecondaryButton>
                <SecondaryButton type="button" disabled={saving} onClick={onCancel}>취소</SecondaryButton>
            </FormFooter>
        </FormLayout>
    );
}

const QuestionFields = styled.fieldset`
    min-width: 0;
    padding: 0;
    border: 0;

    button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    p {
        font-size: 12px;
        line-height: 1.5;
    }
`;

const QuestionHeading = styled.h3`
    color: #FFBF00;
    font: 400 24px/1.2 var(--font-hs);
`;

const QuestionRow = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 8px;
`;

const QuestionInput = styled(TextInput)`
    min-height: 32px;
`;

const AddQuestionButton = styled(PrimaryButton)`
    min-height: 32px;
    border: 1px dashed #FFBF00;
    background: transparent;
    color: #FFBF00;
`;
