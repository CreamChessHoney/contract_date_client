
'use client'

import styled from "@emotion/styled";
import Image from "next/image";
import { useEffect, useId, useState } from "react";
import Modal from "../common/modal";
import QuestionnaireForm from "./questionnaireform";

export interface TicketData {
    place: string,
    location: string,
    day?: string,
    time?: string,
    des: string,
    tags: string[],
    questions?: string[],
    image?: { src: string, alt: string },
    photo?: Blob | null
}

const Ticket = ({ data }: { data: TicketData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [photoUrl, setPhotoUrl] = useState<string>();
    const panelId = useId();
    const detailImage = photoUrl ? { src: photoUrl, alt: `${data.place} 티켓 사진` } : data.image;

    useEffect(() => () => {
        if (photoUrl) URL.revokeObjectURL(photoUrl);
    }, [photoUrl]);

    return (
        <TicketWrapper data-open={isOpen}>
            <TicketLayout>
                <LeftBlock>
                    <LocationBox>
                        <Location>{data.location}</Location>
                        {(data.day || data.time) && (
                            <DayTimeBox>
                                {data.day && <Day>{data.day}</Day>}
                                {data.time && <Time>{data.time}</Time>}
                            </DayTimeBox>
                        )}
                    </LocationBox>
                    <Place>{data.place}</Place>
                </LeftBlock>

                <CenterBlock>
                    <InfroBox>
                        <Des>{data.des}</Des>

                        <RightBlock>
                            <SupportBtn
                                type="button"
                                aria-controls={panelId}
                                aria-expanded={isOpen}
                                onClick={() => setIsOpen((prev) => !prev)}
                            >
                                지원하기
                            </SupportBtn>
                            <SupportBtn
                                type="button"
                                aria-haspopup="dialog"
                                onClick={() => {
                                    if (data.photo) setPhotoUrl(URL.createObjectURL(data.photo));
                                    setIsDetailOpen(true);
                                }}
                            >
                                상세정보
                            </SupportBtn>
                        </RightBlock>
                    </InfroBox>

                    <TagRow>
                        {data.tags.map((tag, index) => (
                            <Tag key={index}>#{tag}</Tag>
                        ))}
                    </TagRow>
                </CenterBlock>
            </TicketLayout>

            <FormPanel id={panelId} inert={!isOpen}>
                <FormClip>
                    <QuestionnaireForm questions={data.questions} />
                </FormClip>
            </FormPanel>

            {isDetailOpen && (
                <Modal
                    options={{
                        title: `${data.place} 상세정보`,
                        hideTitle: true,
                        showCloseButton: true,
                        content: detailImage && (
                            <DetailMedia>
                                <Image
                                    src={detailImage.src}
                                    alt={detailImage.alt}
                                    unoptimized={Boolean(photoUrl)}
                                    fill
                                    sizes="(max-width: 392px) 80vw, 306px"
                                />
                            </DetailMedia>
                        ),
                        description: data.des,
                    }}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setPhotoUrl(undefined);
                    }}
                />
            )}
        </TicketWrapper>
    )
}

export default Ticket;

const TicketWrapper = styled.article`
    width: 100%;
    flex-shrink: 0;
    --ticket-expand-duration: 350ms;
`;

const TicketLayout = styled.div`
    width: 100%;
    aspect-ratio: 366 / 82;
    flex-shrink: 0;
    background: url("/assets/ticket_background.svg") center / 100% 100% no-repeat;
    padding: 0 26px;
    display: flex;
    align-items: center;
    gap: 12px;
    overflow: hidden;
    flex-direction: row;
    box-sizing: border-box;
`;

const LeftBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 0 1 35%;
    max-width: 130px;
    min-width: 0;
`;

const RightBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex-shrink: 0;
`;

const Day = styled.p`
    font-family: var(--font-hs);
    font-size: 10px;
    color: #FFBF00;
    white-space: nowrap;
`;

const Location = styled.p`
    font-family: var(--font-hs);
    font-size: 22px;
    color: #FFBF00;
    white-space: nowrap;
`;

const Time = styled.p`
    font-family: var(--font-hs);
    font-size: 10px;
    color: #FFBF00;
    white-space: nowrap;
`;

const CenterBlock = styled.div`
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
`;

const Place = styled.p`
    font-family: var(--font-hs);
    font-size: 28px;
    color: #FFBF00;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
`;

const Des = styled.p`
    flex: 1;
    min-width: 0;
    font-family: var(--font-pretendard);
    font-size: 10px;
    font-weight: 400;
    color: #FFFFFF;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

const TagRow = styled.div`
    display: flex;
    gap: 4px;
    overflow-x: auto;
    overflow-y: hidden;
    margin-top: 2px;
    min-width: 0;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`;

const Tag = styled.span`
    font-family: var(--font-pretendard);
    font-size: 9px;
    font-weight: 700;
    color: #921D1D;
    border-radius: 8px;
    background: #FFBF00;
    display: inline-flex;
    height: 16px;
    padding: 1px 4px 2px 4px;
    justify-content: center;
    align-items: center;
    white-space: nowrap;
    flex-shrink: 0;
`;

const DayTimeBox = styled.div`
    display: flex;
    flex-direction: column;
    margin-left: 4px;
`;

const LocationBox = styled.div`
    display: flex;
    flex-direction: row;
    align-items: end;
    min-width: 0;
    overflow: hidden;
`;

const SupportBtn = styled.button`
    width: 40px;
    height: 16px;
    flex-shrink: 0;
    border-radius: 20px;
    border: none;
    background: #FFBF00;
    color: #B90505;
    font-family: Pretendard;
    font-size: 8px;
    font-style: normal;
    font-weight: 800;
    line-height: normal;
    cursor: pointer;
    text-align: center;
    padding: 0;

    transition: all 0.2s ease-in-out;

    &:hover {
        background: #d5a000ff;
    }
`;

const InfroBox = styled.div`
    display: flex;
    flex-direction: row;
    gap: 8px;
    align-items: center;
    min-width: 0;
    width: 100%;
`;

const DetailMedia = styled.div`
    position: relative;
    aspect-ratio: 308 / 150;

    img {
        object-fit: cover;
    }
`;

const FormPanel = styled.div`
    display: grid;
    width: 94%;
    margin-inline: auto;
    grid-template-rows: minmax(var(--ticket-gap, 0px), 0fr);
    transition: grid-template-rows var(--ticket-expand-duration) ease;

    article[data-open="true"] & {
        grid-template-rows: minmax(var(--ticket-gap, 0px), 1fr);
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const FormClip = styled.div`
    min-height: 0;
    overflow: hidden;
    background: #084700 url("/assets/form_background.svg") center / cover no-repeat;
    opacity: 0.8;
    visibility: hidden;
    transition: visibility 0s var(--ticket-expand-duration);

    article[data-open="true"] & {
        visibility: visible;
        transition-delay: 0s;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;
