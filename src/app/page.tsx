'use client'

import styled from "@emotion/styled";
import dDay from "@/lib/calculatedday";

import Bottomgradient from "@/components/home/bottomgradient";
import Navbar from "@/components/common/navbar";

const Mockcouple = 29;

const Home = () => {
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