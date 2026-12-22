'use client'

import { useState } from "react";
import styled from "@emotion/styled";
import dDay from "@/lib/calculatedday";

import Bottomgradient from "@/components/common/bottomgradient";
import Navbar from "@/components/common/navbar";

import { DayFillterBox, PlaceFillterBox, TicketBox, Addticketbutton } from "@/components/home/home";

const Mockcouple = 29;

const Home = () => {
  const [day, setDay] = useState("전체");
  const [place, setPlace] = useState("전체");

  return (
    <HomeLayout>
      <InfoContainer>
        <DdayTitle>D-{dDay}</DdayTitle>
        <CoupleText>총<CoupleCount>{Mockcouple}</CoupleCount>커플 매칭</CoupleText>
      </InfoContainer>
      <TitleContainer>
        <TitleBox>
          <SubTitle>오늘만!</SubTitle>
        </TitleBox>
        <MainTitle>계약연애소</MainTitle>
      </TitleContainer>

      <Addticketbutton />

      <FillterContainer>
        <DayFillterBox value={day} onChange={setDay} />
        <PlaceFillterBox value={place} onChange={setPlace} />
      </FillterContainer>
      <TicketBox day={day} place={place} />
      <Bottomgradient />
      <Navbar />
    </HomeLayout>
  )
};
export default Home;

const HomeLayout = styled.section`
  min-height: 100vh;
  min-height: 100dvh;
  background: url("/assets/background.svg") center / cover no-repeat;
`;

const SubTitle = styled.p`
  font-family: var(--font-ok);
  font-size: 32px;  
  color : #fafafaff;
`;

const MainTitle = styled.p`
  font-family: var(--font-hs);
  font-size: 64px;
  color : #FFBF00;
`
const DdayTitle = styled.p`
  font-family: var(--font-hs);
  font-size: 32px;
  color : #fafafaff;
`
const CoupleText = styled.p`
  font-family: var(--font-ok);
  font-size: 20px;
  color : #fafafaff;
`
const CoupleCount = styled.span`
  font-size: 30px;
  color : #FFBF00;
`
const TitleBox = styled.div`
  display: inline-block;
  transform: rotate(-6deg);
  transform-origin: center center; 
`
const TitleContainer = styled.div`
  display : flex;
  flex-direction : column;
  align-items: left;
  gap : 2px;
  width : 100%;
`

const InfoContainer = styled.div`
  display : flex;
  flex-direction : column;
  align-items: end;
  width : 100%;
`
const FillterContainer = styled.div`
  display : flex;
  flex-direction : row;
  align-items: center;
  width : 100%;
  justify-content: start;
  gap: 2em;
`