/**
 * 커밋 메시지 컨벤션: "타입 :: 내용"
 * 예) feat :: 로그인 화면 추가, fix(navbar) :: 아이콘 fill 오류 수정
 */
/** @type {import('@commitlint/types').UserConfig} */
export default {
  parserPreset: {
    parserOpts: {
      headerPattern: /^(\w+)(?:\((.+)\))? :: (.+)$/,
      headerCorrespondence: ["type", "scope", "subject"],
    },
  },
  rules: {
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],
    "type-enum": [
      2,
      "always",
      [
        "feat", // 새 기능
        "fix", // 버그 수정
        "refactor", // 리팩토링 (동작 변화 없음)
        "chore", // 설정, 의존성 등 기타
        "docs", // 문서
        "test", // 테스트
        "style", // 코드 포맷/스타일
        "design", // UI 스타일링
        "comment", // 주석
        "rename", // 이름/경로 변경
        "remove", // 파일/코드 삭제
        "init", // 초기 설정
        "setting", // 환경 설정
        "ai", // AI 관련 작업
      ],
    ],
    "subject-full-stop": [2, "never", "."], // 끝에 마침표 금지
    "header-max-length": [2, "always", 100],
    // 한글 등 자유로운 대소문자 허용
    "subject-case": [0],
    "type-case": [0],
  },
};
