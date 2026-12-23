# Contract Date

크리스마스 계약 연애 서비스 **오늘만!계약연애소**의 프론트엔드 레포입니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Emotion (`@emotion/styled`)
- **Font**: `next/font/local` — Pretendard Variable, HS, OK
- **Compiler**: React Compiler
- **Commit Automation**: Husky + commitlint

## Getting Started

```bash
# 설치 (husky 훅이 prepare 스크립트로 자동 설치됩니다)
npm i

# 개발 서버
npm run dev

# 프로덕션 빌드 / 실행
npm run build
npm run start

# 린트
npm run lint
```

## Project Structure

```
src/
├── app/           # Next.js App Router (라우트, 레이아웃, 글로벌 스타일)
├── components/    # 공통 UI와 홈 화면 (registration: 티켓 등록, application: 지원)
├── domain/        # 티켓 모델·저장소 계약·등록 및 필터 규칙, D-day 계산
├── data/tickets/  # IndexedDB 저장소 구현과 예시 티켓
├── hooks/         # 화면 상태, 저장소 호출, 브라우저 자원 수명 관리
├── lib/           # Emotion 레지스트리, 폰트 설정
└── fonts/         # 로컬 폰트 파일 (next/font로 로드)
public/
└── assets/        # URL로 참조하는 정적 에셋 (배경 SVG 등)
```

> 참고: `import`로 가져오는 것은 `src/`, URL 문자열로 참조하는 것만 `public/`에 둡니다.

홈 페이지에서 `useTicketFeed`에 저장소 구현을 전달합니다. 등록·조회 흐름은 `TicketRepository` 계약을 사용하고, `domain/`은 React나 IndexedDB를 가져오지 않습니다.

## Convention

### Branch

```
<type>/#<issue-number>-<short-description>
```

예시: `feat/#12-user-login`

### Commit

```
<type>(<scope>) :: <subject>
```

Husky(commit-msg 훅)로 형식이 강제됩니다. 형식을 어기면 커밋이 거부됩니다.

| 타입     | 용도                    |
| -------- | ----------------------- |
| feat     | 새로운 기능             |
| fix      | 버그 수정               |
| refactor | 리팩토링 (동작 변화 없음) |
| chore    | 설정, 의존성 등 기타    |
| docs     | 문서 작업               |
| test     | 테스트 코드             |
| style    | 코드 포맷/스타일        |
| design   | UI 스타일링             |
| comment  | 주석                    |
| rename   | 이름/경로 변경          |
| remove   | 파일/코드 삭제          |
| init     | 초기 설정               |
| setting  | 환경 설정               |
| ai       | AI 관련 작업            |

예시: `feat :: 로그인 화면 추가`, `fix(navbar) :: 아이콘 fill 오류 수정`

### PR

```
<type> :: <간결한 설명>
```

예시: `feat :: 소셜 로그인 기능 추가`

GitHub Actions(`pr-title-check.yml`)가 PR 제목 형식을 검사합니다.

## Automation

- **이슈 템플릿**: `.github/ISSUE_TEMPLATE/` — Feature / Bug / Refactor / Chore / Docs / AI Task
- **PR 템플릿**: `.github/PULL_REQUEST_TEMPLATE.md`
- **커밋 메시지 검사**: Husky + commitlint (`.husky/commit-msg`)
- **PR 제목 검사**: GitHub Actions (`.github/workflows/pr-title-check.yml`)
- **CODEOWNERS**: 모든 PR에 리뷰 요청 자동 지정
