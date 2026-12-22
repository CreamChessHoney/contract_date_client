'use client'
import styled from "@emotion/styled";

import Ticket from "./ticket";

const Mockdata = [
    {
        place: "롯데월드",
        location: "잠실",
        day: "12.25",
        time: "12:00~19:00",
        des: "친구랑 놀려고 예약했는데 친구가 여친생겨서 도망갔습니다..",
        tags: ["칼N빵", "고등학생", "스킨십 X"]
    },
    {
        place: "에버랜드",
        location: "용인",
        day: "12.24",
        time: "10:00~18:00",
        des: "크리스마스 이브에 같이 놀러 갈 사람 구합니다!",
        tags: ["각자 결제", "대학생", "스킨십 무관"]
    },
    {
        place: "성수동",
        location: "성수",
        day: "12.26",
        time: "14:00~18:00",
        des: "팝업스토어 구경하고 맛있는 거 먹으러 가실 분!",
        tags: ["더치페이", "직장인", "스킨십 X"]
    },
    {
        place: "한강공원",
        location: "반포",
        day: "12.27",
        time: "16:00~20:00",
        des: "치킨 시켜 먹으면서 편하게 이야기하실 분 구합니다.",
        tags: ["N빵", "대학생", "동성만"]
    },
    {
        place: "코엑스",
        location: "삼성",
        day: "12.28",
        time: "13:00~17:00",
        des: "전시회 보고 밥 먹으러 갈 사람 구해요. 편하게 놀아요!",
        tags: ["각자 결제", "고등학생", "스킨십 X"]
    },
    {
        place: "홍대 보드게임카페",
        location: "홍대",
        day: "12.29",
        time: "18:00~22:00",
        des: "보드게임 좋아하는 사람들끼리 모여서 놀아요!",
        tags: ["1/N", "대학생", "스킨십 무관"]
    },
    {
        place: "잠실 야구장",
        location: "잠실",
        day: "01.03",
        time: "14:00~18:00",
        des: "야구 직관 같이 가실 분! 처음 보는 분도 환영합니다.",
        tags: ["각자 결제", "직장인", "스킨십 X"]
    },
    {
        place: "롯데시네마 월드타워",
        location: "잠실",
        day: "12.30",
        time: "19:30~22:00",
        des: "영화 예매했는데 같이 보기로 한 사람이 잠수 탔습니다.",
        tags: ["티켓비 N빵", "대학생", "동성만"]
    },
    {
        place: "남산타워",
        location: "명동",
        day: "01.01",
        time: "11:00~15:00",
        des: "새해 첫날 남산 산책 같이 하실 분 구합니다!",
        tags: ["각자 결제", "직장인", "스킨십 X"]
    },
    {
        place: "을왕리 해수욕장",
        location: "인천",
        day: "12.31",
        time: "20:00~01:00",
        des: "연말에 바다 보러 가실 분! 같이 드라이브해요.",
        tags: ["기름값 N빵", "대학생", "동성만"]
    },
    {
        place: "강남 방탈출카페",
        location: "강남",
        day: "12.27",
        time: "15:00~17:00",
        des: "공포 테마 도전할 사람 구합니다. 겁 많아도 괜찮아요.",
        tags: ["비용 N빵", "고등학생", "스킨십 X"]
    },
    {
        place: "뚝섬 한강공원",
        location: "뚝섬",
        day: "01.04",
        time: "13:00~17:00",
        des: "보드 타고 카페도 가실 분 구합니다!",
        tags: ["각자 결제", "직장인", "동성만"]
    }
];

const TicketBox = () => {
    return (
        <TicketBoxLayout>
            {Mockdata.map((item, i) => <Ticket key={i} data={item} />)}
        </TicketBoxLayout>
    )
}

export default TicketBox;

const TicketBoxLayout = styled.div`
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
    gap: 12px;
    padding: 4px 4px 96px;
`