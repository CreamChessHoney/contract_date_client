'use client'

import styled from "@emotion/styled";
import { css } from "@emotion/react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { TicketData } from "./ticket";
import { ticketDays } from "./ticketdays";
import TimeWheelPicker from "./timewheelpicker";

export type RegisterTicket = (ticket: TicketData, photo: File | null) => Promise<void>;

interface AddTicketFormProps {
    onRegister: RegisterTicket;
    onCancel: () => void;
}

const locations = ["성수", "홍대", "잠실", "강남"];
const tagGroups = [
    { name: "age", label: "연령대", options: ["고등학생", "대학생", "직장인"], value: "고등학생" },
    { name: "contact", label: "스킨십 조건", options: ["스킨십 X", "가벼운 터치", "합의 후 결정"], value: "합의 후 결정" },
];
const splitPayment = "칼N빵";
const paymentOptions = [splitPayment, "방장 올인"];
const descriptionLimit = 300;
const maxQuestions = 3;

interface ChoicesProps {
    name: string;
    label: string;
    options: string[];
    value: string;
    onSelect?: (option: string) => void;
    isLocation?: boolean;
}

const Choices = ({ name, label, options, value, onSelect, isLocation }: ChoicesProps) => {
    const Group = isLocation ? LocationGroup : TagGroup;

    return (
        <Group aria-label={label}>
            {options.map((option) => (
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
};

const TicketQuestions = ({ active, saving }: { active: boolean; saving: boolean }) => {
    const [rows, setRows] = useState<number[]>([0]);
    const nextId = useRef(1);
    const headingRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (active) headingRef.current?.focus();
    }, [active]);

    return (
        <QuestionStep hidden={!active} disabled={!active || saving}>
            <FormHeader>
                <QuestionHeading ref={headingRef} tabIndex={-1}>사전질문 추가</QuestionHeading>
                <p>지원자에게 묻고 싶은 질문을 1개 이상, 최대 {maxQuestions}개까지 작성해 주세요.</p>
            </FormHeader>
            <TicketDivider aria-hidden="true" />
            <FormBody>
                {rows.map((id, index) => (
                    <QuestionRow key={id}>
                        <FieldLabel>
                            <FieldTitle>질문 {index + 1}</FieldTitle>
                            <QuestionInput name="question" placeholder="질문을 입력해주세요" required pattern={".*\\S.*"} />
                        </FieldLabel>
                        <CancelButton
                            type="button"
                            aria-label={`질문 ${index + 1} 삭제`}
                            disabled={rows.length === 1}
                            onClick={() => setRows(rows.filter(row => row !== id))}
                        >삭제</CancelButton>
                    </QuestionRow>
                ))}
                <AddQuestionButton type="button" disabled={rows.length >= maxQuestions} onClick={() => {
                    const id = nextId.current++;
                    setRows(previous => [...previous, id]);
                }}>+ 질문 추가</AddQuestionButton>
            </FormBody>
        </QuestionStep>
    );
};

const AddTicketForm = ({ onRegister, onCancel }: AddTicketFormProps) => {
    const countId = useId();
    const [step, setStep] = useState<"details" | "questions">("details");
    const [place, setPlace] = useState("");
    const [isPlaceFocused, setIsPlaceFocused] = useState(false);
    const [description, setDescription] = useState("");
    const [payment, setPayment] = useState(splitPayment);
    const [photo, setPhoto] = useState<{ file: File; preview: string } | null>(null);
    const [photoError, setPhotoError] = useState(false);
    const [scheduleDay, setScheduleDay] = useState("");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const [editingTime, setEditingTime] = useState<"start" | "end" | null>(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(false);
    const previewUrl = useRef<string | null>(null);
    const canRegister = Boolean(place.trim() && description.trim() && scheduleDay && start && end && !saving);
    const showsPrice = payment === splitPayment;

    useEffect(() => () => {
        if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
    }, []);

    const handlePhoto = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            event.currentTarget.value = "";
            setPhotoError(true);
            return;
        }

        if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
        const preview = URL.createObjectURL(file);
        previewUrl.current = preview;
        setPhoto({ file, preview });
        setPhotoError(false);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canRegister) return;
        if (step === "details") {
            setStep("questions");
            return;
        }

        const fields = new FormData(event.currentTarget);
        const questions = fields.getAll("question").map(value => String(value).trim());
        if (!questions.length || questions.length > maxQuestions || questions.some(question => !question)) return;

        const tags = tagGroups.map(({ name }) => String(fields.get(name)));
        tags.push(payment);
        const price = fields.get("price");
        if (showsPrice && price) tags.push(`인당 ${price}만원`);

        setSaving(true);
        setSaveError(false);
        try {
            await onRegister({
                place: place.trim(),
                location: String(fields.get("location")),
                day: scheduleDay,
                time: `${start}~${end}`,
                des: description.trim(),
                tags,
                questions,
            }, photo?.file ?? null);
        } catch {
            setSaving(false);
            setSaveError(true);
        }
    };

    const details = (
        <div hidden={step !== "details"}>
            <FormHeader>
                <Choices name="location" label="지역" options={locations} value="잠실" isLocation />
                <PlaceInput
                    name="place"
                    aria-label="장소"
                    placeholder={isPlaceFocused ? undefined : "장소를 입력해주세요."}
                    value={place}
                    onChange={(event) => setPlace(event.target.value)}
                    onFocus={() => setIsPlaceFocused(true)}
                    onBlur={() => setIsPlaceFocused(false)}
                    required
                />
            </FormHeader>
            <TicketDivider aria-hidden="true" />

            <FormBody>
                <Schedule>
                    <FieldLabel>
                        <FieldTitle>날짜</FieldTitle>
                        <select required value={scheduleDay} onChange={event => setScheduleDay(event.target.value)}>
                            <option value="">선택</option>
                            {ticketDays.map(day => <option key={day} value={day}>{day.replace(".", "/")}</option>)}
                        </select>
                    </FieldLabel>
                    <FieldLabel>
                        <FieldTitle>시작 시각</FieldTitle>
                        <button type="button" aria-haspopup="dialog" aria-label={`시작 시각 ${start || "선택"}`}
                            onClick={() => setEditingTime("start")}>{start || "선택"}</button>
                    </FieldLabel>
                    <FieldLabel>
                        <FieldTitle>종료 시각</FieldTitle>
                        <button type="button" aria-haspopup="dialog" aria-label={`종료 시각 ${end || "선택"}`}
                            onClick={() => setEditingTime("end")}>{end || "선택"}</button>
                    </FieldLabel>
                </Schedule>
                {editingTime && (
                    <TimeWheelPicker
                        label={editingTime === "start" ? "시작 시각" : "종료 시각"}
                        value={editingTime === "start" ? start : end}
                        onApply={editingTime === "start" ? setStart : setEnd}
                        onClose={() => setEditingTime(null)}
                    />
                )}
                <TagList>
                    {tagGroups.map((group) => <Choices key={group.name} {...group} />)}
                    <Choices
                        name="payment"
                        label="비용 부담"
                        options={paymentOptions}
                        value={payment}
                        onSelect={setPayment}
                    />
                </TagList>

                {showsPrice && (
                    <PriceLabel>
                        <PriceTag>#인당 N만원</PriceTag>
                        <PriceInput name="price" type="number" min="0" step="any" placeholder="N만원을 입력해주세요" />
                    </PriceLabel>
                )}

                <FieldLabel>
                    <FieldTitle>상세 설명을 입력해주세요</FieldTitle>
                    <DescriptionBox>
                        <DescriptionInput
                            name="description"
                            aria-describedby={countId}
                            placeholder="상세설명을 입력해주세요"
                            value={description}
                            maxLength={descriptionLimit}
                            onChange={(event) => setDescription(event.target.value)}
                            required
                        />
                        <CharacterCount id={countId}>{description.length}/{descriptionLimit}자</CharacterCount>
                    </DescriptionBox>
                </FieldLabel>

                <PhotoField>
                    <FieldTitle>활동에 필요한 번들 사진을 업로드해주세요</FieldTitle>
                    <PhotoBox>
                        {photo ? (
                            <Image src={photo.preview} alt="선택한 사진 미리보기" unoptimized fill sizes="330px" />
                        ) : "탭하여 이미지 업로드"}
                        <PhotoInput aria-label="티켓 사진 선택" type="file" accept="image/*" onChange={handlePhoto} />
                    </PhotoBox>
                    {photoError && <span role="alert">이미지 파일을 선택해주세요.</span>}
                </PhotoField>
            </FormBody>
        </div>
    );

    return (
        <FormLayout onSubmit={handleSubmit}>
            {details}
            <TicketQuestions active={step === "questions"} saving={saving} />

            <FormFooter>
                {saveError && <span role="alert">티켓을 저장하지 못했어요. 브라우저 저장 공간을 확인하고 다시 시도해주세요.</span>}
                <RegisterButton type="submit" disabled={!canRegister}>
                    {step === "details" ? "다음" : "등록하기"}
                </RegisterButton>
                {step === "questions" && (
                    <CancelButton type="button" disabled={saving} onClick={() => {
                        setSaveError(false);
                        setStep("details");
                    }}>이전</CancelButton>
                )}
                <CancelButton type="button" disabled={saving} onClick={onCancel}>취소</CancelButton>
            </FormFooter>
        </FormLayout>
    );
};

export default AddTicketForm;

const FormLayout = styled.form`
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 577px;
    padding-bottom: max(16px, env(safe-area-inset-bottom));
    border: 5px solid #FFBF00;
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: linear-gradient(90deg, #921D1D, #C10000);
    color: #fff;
    font-family: var(--font-pretendard);
    color-scheme: dark;

    input,
    textarea {
        outline: none;
    }

    button[type]:focus-visible {
        outline: none;
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    &::before,
    &::after {
        content: "";
        position: absolute;
        top: -5px;
        width: 15px;
        height: 15px;
        background: url("/assets/ticket-create-corner.svg") center no-repeat;
        pointer-events: none;
    }

    &::before {
        left: -5px;
    }

    &::after {
        right: -5px;
    }
`;

const FormHeader = styled.header`
    display: grid;
    gap: 13px;
    padding: 8px 12px 9px;
`;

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

const PlaceInput = styled.input`
    width: 100%;
    border: 0;
    background: transparent;
    color: #FFBF00;
    font-family: var(--font-hs);
    font-size: 28px;
    line-height: 1.2;

    &::placeholder {
        color: #FFBF0080;
    }
`;

const TicketDivider = styled.div`
    position: relative;
    height: 2px;
    overflow: hidden;
    flex-shrink: 0;

    &::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 2px;
        height: 359px;
        background: url("/assets/ticket-create-divider.svg") center no-repeat;
        transform: translate(-50%, -50%) rotate(90deg);
    }
`;

const FormBody = styled.div`
    display: grid;
    gap: 12px;
    padding: 7px 12px 0;
`;

const TagList = styled.div`
    display: grid;
    gap: 12px;
`;

const PriceLabel = styled.label`
    display: grid;
    gap: 8px;
`;

const PriceTag = styled.span`
    justify-self: start;
    margin-block: 4px;
    padding: 2px 8px;
    border-radius: 8px;
    background: #FFBF00;
    color: #921D1D;
    font-size: 9px;
    font-weight: 600;
`;

const compactField = css`
    width: 100%;
    border: 0;
    border-radius: 8px;
    background: #4E4E4E4D;
    color: #fff;
    font: inherit;
    font-size: 12px;
    padding: 3px 8px;

    &:focus-visible {
        background: #FFFFFF26;
    }
`;

const PriceInput = styled.input`
    ${compactField}
    &::placeholder {
        color: #FFFFFF99;
    }
`;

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

const FieldLabel = styled.label`
    display: grid;
    gap: 4px;
`;

const FieldTitle = styled.span`
    color: #FFBF00;
    font-family: var(--font-hs);
    font-size: 15px;
    line-height: 1.2;
`;

const DescriptionBox = styled.span`
    position: relative;
    display: block;
`;

const DescriptionInput = styled.textarea`
    display: block;
    width: 100%;
    height: 71px;
    resize: none;
    padding: 8px 8px 19px;
    border: 0;
    border-radius: 8px;
    background: #4E4E4E4D;
    color: #fff;
    font: inherit;
    font-size: 12px;

    &::placeholder {
        color: #FFFFFF99;
    }

    &:focus-visible {
        background: #FFFFFF26;
    }
`;

const CharacterCount = styled.span`
    position: absolute;
    bottom: 8px;
    right: 8px;
    color: #FFFFFFB3;
    font-size: 9px;
    pointer-events: none;
`;

const PhotoField = styled.div`
    display: grid;
    gap: 4px;
    margin-top: 12px;
    font-size: 12px;
`;

const PhotoBox = styled.label`
    position: relative;
    display: grid;
    place-items: center;
    height: 71px;
    overflow: hidden;
    border-radius: 8px;
    background: #4E4E4E4D;
    color: #FFFFFF99;
    font-size: 10px;

    img {
        object-fit: cover;
    }

    &:has(input:focus-visible) {
        filter: brightness(1.2);
    }
`;

const PhotoInput = styled.input`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
`;

const FormFooter = styled.footer`
    display: grid;
    gap: 2px;
    margin-top: auto;
    padding: 15px 25px 0;
`;

const RegisterButton = styled.button`
    min-height: 27px;
    border: 0;
    border-radius: 8px;
    background: #FFBF00;
    color: #921D1D;
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;

    &:disabled {
        cursor: not-allowed;
    }
`;

const CancelButton = styled.button`
    justify-self: center;
    min-height: 24px;
    padding-inline: 8px;
    border: 0;
    background: transparent;
    color: #FFBF00B3;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`;

const QuestionStep = styled.fieldset`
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

const QuestionInput = styled(PriceInput)`
    min-height: 32px;
`;

const AddQuestionButton = styled(RegisterButton)`
    min-height: 32px;
    border: 1px dashed #FFBF00;
    background: transparent;
    color: #FFBF00;
`;
