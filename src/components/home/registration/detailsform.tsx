import styled from "@emotion/styled";
import { useId, useState, type FormEvent } from "react";
import {
    buildTicketDetails, descriptionLimit, hasRequiredDetails, splitPayment, type TicketSchedule,
} from "@/domain/tickets/registration";
import type { TicketDetails } from "@/domain/tickets/ticket";
import Choices from "./choices";
import {
    FieldLabel, FieldTitle, FormBody, FormFooter, FormHeader, FormLayout,
    PrimaryButton, SecondaryButton, TextInput, TicketDivider,
} from "./formstyles";
import TicketPhotoField from "./photofield";
import ScheduleFields from "./schedulefields";

const locations = ["성수", "홍대", "잠실", "강남"];
const paymentOptions = [splitPayment, "방장 올인"];

interface TicketDetailsFormProps {
    hidden: boolean;
    onNext: (ticket: TicketDetails) => void;
    onCancel: () => void;
}

export default function TicketDetailsForm({ hidden, onNext, onCancel }: TicketDetailsFormProps) {
    const countId = useId();
    const [place, setPlace] = useState("");
    const [isPlaceFocused, setIsPlaceFocused] = useState(false);
    const [description, setDescription] = useState("");
    const [payment, setPayment] = useState(splitPayment);
    const [schedule, setSchedule] = useState<TicketSchedule>({ day: "", start: "", end: "" });
    const [photo, setPhoto] = useState<File | null>(null);
    const details = { place, description, schedule };
    const canContinue = hasRequiredDetails(details);

    function handleNext(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!canContinue || hidden) return;
        const fields = new FormData(event.currentTarget);
        const ticket = buildTicketDetails(details, {
            location: String(fields.get("location")),
            age: String(fields.get("age")),
            contact: String(fields.get("contact")),
            payment,
            price: String(fields.get("price") ?? ""),
        });
        onNext({ ...ticket, photo });
    }

    return (
        <FormLayout hidden={hidden} onSubmit={handleNext}>
            <FormHeader>
                <Choices name="location" label="지역" options={locations} value="잠실" isLocation />
                <PlaceInput
                    name="place"
                    aria-label="장소"
                    placeholder={isPlaceFocused ? undefined : "장소를 입력해주세요."}
                    value={place}
                    onChange={event => setPlace(event.target.value)}
                    onFocus={() => setIsPlaceFocused(true)}
                    onBlur={() => setIsPlaceFocused(false)}
                    required
                />
            </FormHeader>
            <TicketDivider aria-hidden="true" />
            <FormBody>
                <ScheduleFields value={schedule} onChange={setSchedule} />
                <TagList>
                    <Choices name="age" label="연령대" options={["고등학생", "대학생", "직장인"]} value="고등학생" />
                    <Choices name="contact" label="스킨십 조건" options={["스킨십 X", "가벼운 터치", "합의 후 결정"]} value="합의 후 결정" />
                    <Choices name="payment" label="비용 부담" options={paymentOptions} value={payment} onSelect={setPayment} />
                </TagList>
                {payment === splitPayment && (
                    <PriceLabel>
                        <PriceTag>#인당 N만원</PriceTag>
                        <TextInput name="price" type="number" min="0" step="any" placeholder="N만원을 입력해주세요" />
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
                            onChange={event => setDescription(event.target.value)}
                            required
                        />
                        <CharacterCount id={countId}>{description.length}/{descriptionLimit}자</CharacterCount>
                    </DescriptionBox>
                </FieldLabel>
                <TicketPhotoField onSelect={setPhoto} />
            </FormBody>
            <FormFooter>
                <PrimaryButton type="submit" disabled={!canContinue}>다음</PrimaryButton>
                <SecondaryButton type="button" onClick={onCancel}>취소</SecondaryButton>
            </FormFooter>
        </FormLayout>
    );
}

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
