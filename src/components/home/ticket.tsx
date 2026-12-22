
'use client'

import styled from "@emotion/styled";

interface DATA {
    place: string,
    location: string,
    day: string,
    time: string,
    des: string,
    tags: string[]
}

const Ticket = ({ data }: { data: DATA }) => {
    return (
        <TicketLayout>
            <LeftBlock>
                <LocationBox>
                    <Location>{data.location}</Location>
                    <DayTimeBox>
                        <Day>{data.day}</Day>
                        <Time>{data.time}</Time>
                    </DayTimeBox>
                </LocationBox>
                <Place>{data.place}</Place>
            </LeftBlock>

            <CenterBlock>
                <InfroBox>
                    <Des>{data.des}</Des>

                    <RightBlock>
                        <SupportBtn>지원하기</SupportBtn>
                        <SupportBtn>상세정보</SupportBtn>
                    </RightBlock>
                </InfroBox>

                <TagRow>
                    {data.tags.map((tag, index) => (
                        <Tag key={index}>#{tag}</Tag>
                    ))}
                </TagRow>
            </CenterBlock>
        </TicketLayout>
    )
}

export default Ticket;


const TicketLayout = styled.section`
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
    outline: none;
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
