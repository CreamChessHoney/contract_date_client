export function  loginWithKakao() {
  const kakao = window.Kakao;

  if (!kakao || !kakao.isInitialized()) {
    console.error("카카오 SDK가 초기화되지 않았습니다.");
    return;
  }

  kakao.Auth.login({
    success: (response) => {
      console.log("Access Token 발급 성공:", Boolean(response.access_token));
    },
    fail: (error) => {
      console.error("카카오 로그인 실패:", error);
    },
  });
}