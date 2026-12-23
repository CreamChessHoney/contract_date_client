'use client'
import styled from "@emotion/styled";

import Ticket, { type TicketData } from "./ticket";

export type TicketEntry = TicketData & { id: string };
const mockTicketImage = {
    src: "/assets/ticket-detail-preview.webp",
    alt: "티켓 상세정보 예시 사진",
};

const Mockdata = [
    {
        id: "lotte-world",
        place: "롯데월드",
        location: "잠실",
        day: "12.25",
        time: "12:00~19:00",
        des: "친구랑 놀려고 예약했는데 친구가 여친생겨서 도망갔습니다..",
        tags: ["칼N빵", "고등학생", "스킨십 X"]
    },
    {
        id: "seokchon-lake",
        place: "석촌호수",
        location: "잠실",
        day: "12.24",
        time: "10:00~18:00",
        des: "크리스마스 이브에 같이 놀러 갈 사람 구합니다!",
        tags: ["각자 결제", "대학생", "스킨십 무관"]
    },
    {
        id: "seongsu-pop-up",
        place: "성수동",
        location: "성수",
        day: "12.24",
        time: "14:00~18:00",
        des: "팝업스토어 구경하고 맛있는 거 먹으러 가실 분!",
        tags: ["더치페이", "직장인", "스킨십 X"]
    },
    {
        id: "mangwon-hangang",
        place: "망원한강공원",
        location: "홍대",
        day: "12.25",
        time: "16:00~20:00",
        des: "치킨 시켜 먹으면서 편하게 이야기하실 분 구합니다.",
        tags: ["N빵", "대학생", "동성만"]
    },
    {
        id: "coex",
        place: "코엑스",
        location: "강남",
        day: "12.25",
        time: "13:00~17:00",
        des: "전시회 보고 밥 먹으러 갈 사람 구해요. 편하게 놀아요!",
        tags: ["각자 결제", "고등학생", "스킨십 X"]
    },
    {
        id: "hongdae-board-games",
        place: "홍대 보드게임카페",
        location: "홍대",
        day: "12.24",
        time: "18:00~22:00",
        des: "보드게임 좋아하는 사람들끼리 모여서 놀아요!",
        tags: ["1/N", "대학생", "스킨십 무관"]
    },
    {
        id: "jamsil-baseball",
        place: "잠실 야구장",
        location: "잠실",
        day: "12.24",
        time: "14:00~18:00",
        des: "야구 직관 같이 가실 분! 처음 보는 분도 환영합니다.",
        tags: ["각자 결제", "직장인", "스킨십 X"]
    },
    {
        id: "lotte-cinema",
        place: "롯데시네마 월드타워",
        location: "잠실",
        day: "12.25",
        time: "19:30~22:00",
        des: "영화 예매했는데 같이 보기로 한 사람이 잠수 탔습니다.",
        tags: ["티켓비 N빵", "대학생", "동성만"]
    },
    {
        id: "garosu-gil",
        place: "가로수길",
        location: "강남",
        day: "12.24",
        time: "11:00~15:00",
        des: "크리스마스 이브에 가로수길 산책 같이 하실 분 구합니다!",
        tags: ["각자 결제", "직장인", "스킨십 X"]
    },
    {
        id: "hongdae-rooftop",
        place: "홍대 루프탑 바",
        location: "홍대",
        day: "12.24",
        time: "20:00~01:00",
        des: "크리스마스 이브에 홍대에서 야경 보며 놀 사람 구해요!",
        tags: ["각자 결제", "대학생", "동성만"]
    },
    {
        id: "gangnam-escape-room",
        place: "강남 방탈출카페",
        location: "강남",
        day: "12.25",
        time: "15:00~17:00",
        des: "공포 테마 도전할 사람 구합니다. 겁 많아도 괜찮아요.",
        tags: ["비용 N빵", "고등학생", "스킨십 X"]
    },
    {
        id: "ttukseom-hangang",
        place: "뚝섬 한강공원",
        location: "성수",
        day: "12.25",
        time: "13:00~17:00",
        des: "보드 타고 카페도 가실 분 구합니다!",
        tags: ["각자 결제", "직장인", "동성만"]
    }
].map((ticket) => ({ ...ticket, image: mockTicketImage }));

interface TicketBoxProps {
    day: string,
    place: string,
    addedTickets?: TicketEntry[]
}

const TicketBox = ({ day, place, addedTickets = [] }: TicketBoxProps) => {
    const filteredData = [...addedTickets, ...Mockdata].filter((item) => {
        const dayMatch = day === "전체" || item.day === day.replace("/", ".");
        const placeMatch = place === "전체" || item.location === place;
        return dayMatch && placeMatch;
    });

    return (
        <TicketBoxLayout>
            {filteredData.map((item) => (
                <Ticket key={item.id} data={item} />
            ))}
        </TicketBoxLayout>
    )
}

export default TicketBox;

const TicketBoxLayout = styled.div`
    margin-top : 4%;
    z-index : 0;
    width: 100%;
    flex: 1;
    min-height: 0;
    overflow-y: scroll;
    -ms-overflow-style: none;
  scrollbar-width: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 4px 96px;

    & > article:not(:last-child) {
        --ticket-gap: 12px;
    }
`
