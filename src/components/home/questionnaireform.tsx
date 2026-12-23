'use client'

import styled from "@emotion/styled";
import { useId, useState, type FormEvent } from "react";
import Modal, { type ModalOptions } from "../common/modal";

const defaultQuestions = [
    "타본 제일 무서운 놀이기구를 알려주세요",
    "이번 만남에서 가장 기대되는 것을 알려주세요",
];

type SubmissionStep = "check" | "complete";

interface QuestionFieldProps {
    name: string;
    prompt: string;
    value: string;
    onChange: (name: string, value: string) => void;
    placeholder?: string;
    required?: boolean;
}

const QuestionField = ({
    name, prompt, value, onChange, placeholder = "입력하기", required,
}: QuestionFieldProps) => (
    <QuestionRow>
        <span>{prompt}</span>
        <AnswerRow>
            <span aria-hidden="true">A.</span>
            <AnswerInput
                name={name}
                value={value}
                placeholder={placeholder}
                required={required}
                onChange={(event) => onChange(name, event.target.value)}
            />
        </AnswerRow>
    </QuestionRow>
);

const QuestionnaireForm = ({ questions = defaultQuestions }: { questions?: string[] }) => {
    const titleId = useId();
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [hasAgreed, setHasAgreed] = useState(false);
    const [submissionStep, setSubmissionStep] = useState<SubmissionStep | null>(null);
    const canSubmit = hasAgreed && questions.every((_, index) => Boolean(answers[index]?.trim()));

    const modalOptions: Record<SubmissionStep, ModalOptions> = {
        check: {
            title: "고칠 내용은 없는지 한 번 더 확인해 주세요!",
            primaryAction: {
                label: "제출 완료하기",
                onClick: () => setSubmissionStep("complete"),
            },
            secondaryAction: { label: "취소" },
        },
        complete: {
            title: "지원이 완료되었어요!",
            primaryAction: { label: "돌아가기" },
        },
    };

    const updateAnswer = (name: string, value: string) => {
        setAnswers((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (canSubmit) {
            setSubmissionStep("check");
        }
    };

    return (
        <FormLayout aria-labelledby={titleId} onSubmit={handleSubmit}>
            <FormHeader>
                <h3 id={titleId}>사전질문지</h3>
            </FormHeader>

            <QuestionViewport>
                <QuestionList role="region" aria-label="질문 및 답변" tabIndex={0}>
                    {questions.map((prompt, index) => (
                        <QuestionField
                            key={index}
                            name={String(index)}
                            prompt={`Q${index + 1}. ${prompt}`}
                            value={answers[index] ?? ""}
                            onChange={updateAnswer}
                            required
                        />
                    ))}
                    <QuestionField
                        name="message"
                        prompt="EX. 제공자님에게 각오를 적어주세요"
                        value={answers.message ?? ""}
                        onChange={updateAnswer}
                        placeholder="각오를 적어주세요"
                    />
                </QuestionList>
            </QuestionViewport>

            <FormFooter>
                <AgreementLabel>
                    <AgreementInput
                        type="checkbox"
                        name="agreement"
                        checked={hasAgreed}
                        required
                        onChange={(event) => setHasAgreed(event.target.checked)}
                    />
                    <span>위 계약 조건 및 종료 시각에 동의합니다.</span>
                </AgreementLabel>
                <SubmitButton type="submit" disabled={!canSubmit}>제출하기</SubmitButton>
            </FormFooter>
            {submissionStep && (
                <Modal
                    step={submissionStep}
                    options={modalOptions[submissionStep]}
                    onClose={() => setSubmissionStep(null)}
                />
            )}
        </FormLayout>
    );
};

export default QuestionnaireForm;

const FormLayout = styled.form`
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    gap: 12px;
    width: 100%;
    aspect-ratio: 852 / 786;
    min-block-size: min(18rem, 78dvh);
    max-block-size: min(24rem, 78dvh);
    padding: 12px 10px 14px;
    color: #fff;
    font-family: var(--font-pretendard);
    color-scheme: dark;

    --question-field-background: #115901;
    --question-fade-size: 24px;

    :focus-visible {
        outline: 2px solid #FFBF00;
        outline-offset: 2px;
    }
`;

const FormHeader = styled.header`
    h3 {
        font-family: var(--font-hs);
        font-size: 20px;
        font-weight: 400;
        line-height: 1.2;
    }
`;

const QuestionViewport = styled.div`
    display: flex;
    min-block-size: 0;
    mask-image: linear-gradient(
        #000 calc(100% - var(--question-fade-size)),
        transparent
    );
    pointer-events: none;
`;

const QuestionList = styled.div`
    flex: 1;
    min-inline-size: 0;
    display: grid;
    align-content: start;
    gap: 14px;
    overflow-y: auto;
    overscroll-behavior-y: contain;
    padding: 3px 6px calc(var(--question-fade-size) + 4px) 2px;
    scroll-padding-block: 4px calc(var(--question-fade-size) + 4px);
    scrollbar-width: thin;
    scrollbar-color: #258509 transparent;
    pointer-events: auto;

    &:focus-visible {
        outline-offset: -2px;
    }

    &::-webkit-scrollbar {
        width: 4px;
    }

    &::-webkit-scrollbar-thumb {
        border-radius: 4px;
        background: #258509;
    }
`;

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

const FormFooter = styled.footer`
    display: grid;
    gap: 8px;
    margin-inline: 4%;
`;

const AgreementLabel = styled.label`
    display: flex;
    align-items: center;
    gap: 5px;
    min-height: 24px;
    font-size: 13px;
    line-height: 1.35;
    cursor: pointer;
`;

const AgreementInput = styled.input`
    appearance: none;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    inline-size: 16px;
    block-size: 16px;
    border-radius: 5px;
    background: var(--question-field-background);
    cursor: inherit;

    &:checked {
        background: #367c20;
    }

    &:checked::before {
        content: "";
        inline-size: 7px;
        block-size: 4px;
        border: solid #fff;
        border-width: 0 0 2px 2px;
        transform: translateY(-1px) rotate(-45deg);
    }
`;

const SubmitButton = styled.button`
    width: 100%;
    min-height: 32px;
    padding: 5px 8px;
    border: 0;
    border-radius: 8px;
    background: #FFBF00;
    color: #921D1D;
    font: inherit;
    font-size: 14px;
    font-weight: 800;
    cursor: pointer;

    &:disabled {
        background: #d6a000ff;
        cursor: not-allowed;
    }
`;

