'use client'

import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import dDay from "@/lib/calculatedday";

import Bottomgradient from "@/components/home/bottomgradient";
import Navbar from "@/components/common/navbar";
import { loginWithKakao } from "@/lib/kakao";

const Mockcouple = 29;

const Home = () => {
  const [isKakaoReady, setIsKakaoReady] = useState(false);

  useEffect(() => {
    const checkKakaoReady = () => {
      setIsKakaoReady(window.Kakao?.isInitialized() === true);
    };

    window.addEventListener("kakao-ready", checkKakaoReady);
    checkKakaoReady();

    return () => {
      window.removeEventListener("kakao-ready", checkKakaoReady);
    };
  }, []);

  return (
    <HomeLayout>
      <TitleContainer>
        <TitleBox>
          <SubTitle>오늘만!</SubTitle>
        </TitleBox>
        <MainTitle>계약연애소</MainTitle>
      </TitleContainer>
       <KakaoButton onClick={loginWithKakao} disabled={!isKakaoReady}>
        <KakaoIcon src="/assets/kakao_login_light.svg" alt="" />
        {isKakaoReady ? "카카오톡으로 3초만에 시작하기" : "카카오 로그인 준비 중..."}
      </KakaoButton>

      <Bottomgradient />
    </HomeLayout>
  )
};
export default Home;

const KakaoButton = styled.button`
  width: 80%;
  height: 44px;
  margin: 50px auto 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background-color: #fee500;
  color: #191919;
  border: none;
  border-radius: 1px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;

  &:disabled {
    opacity: 0.65;
    cursor: wait;
  }
`;

const KakaoIcon =styled.img`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: block;
  object-fit: contain;
`;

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
  padding-left: 10%;
  margin: 250px auto 0;
`

const InfoContainer = styled.div`
  display : flex;
  flex-direction : column;
  align-items: end;
  width : 100%;
`