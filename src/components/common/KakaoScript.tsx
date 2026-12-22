"use client";

import Script from "next/script";

export default function KakaoScript() {
  const initializeKakao = () => {
    const key = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
    const kakao = window.Kakao;

    console.log("SDK 로딩 상태:", typeof kakao);
    console.log("키 등록 여부:", Boolean(key));

    if (key && kakao && !kakao.isInitialized()) {
      kakao.init(key);
    }

    if (kakao?.isInitialized()) {
      window.dispatchEvent(new Event("kakao-ready"));
    }
  };

  return (
    <Script
      src="https://t1.kakaocdn.net/kakao_js_sdk/v1/kakao.min.js"
      strategy="afterInteractive"
      onReady={initializeKakao}
    />
  );
}