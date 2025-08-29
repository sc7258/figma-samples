# Web 앱 가이드 (React + Vite + Tailwind)

이 폴더(`web/`)는 React(Vite) 기반의 프론트엔드 앱입니다. Tailwind CSS를 사용하며, Figma 디자인과의 정합을 높이기 위한 토큰/스타일이 포함되어 있습니다.

## 요구 사항
- Node.js 18+ 및 npm

## 설치
- 루트 스크립트 사용(권장):
  ```bash
  # 리포지토리 루트에서 실행
  chmod +x ../tools/bootstrap.sh
  ../tools/bootstrap.sh
  ```
- 또는 `web/`에서 직접 설치:
  ```bash
  npm install
  ```

## 실행/빌드
- 개발 서버 실행:
  ```bash
  npm run dev
  ```
- 프로덕션 빌드:
  ```bash
  npm run build
  ```
- 빌드 미리보기:
  ```bash
  npm run preview
  ```

## 주요 파일
- `index.html`: 폰트(Kanit/Inter) 로드, 다크 모드 클래스(`dark`) 지원
- `src/main.jsx`: React 진입점
- `src/App.jsx`: 상태/검색/필터/리스트 로직
- `src/components/*`: Header, SearchBar, FilterTabs, TodoInput, TodoItem, TodoList
- `src/index.css`: Tailwind 엔트리 + 전역 스타일(컨테이너 폭 등)
- `tailwind.config.js`: 색상(`brand`, `muted`, `ink`), `darkMode: 'class'`
 - `design/`: Figma 동기화 산출물(JSON, SVG)

## 디자인 정합(요약)
- 기준 프레임: `MAIN (Light scheme)`(예: `1:2`)
- 컬러: 브랜드 보라 `#6C63FF`, placeholder `muted`
- 반경: 요소 전반 `5px` 반영 (Tailwind 임의 값 사용)
- 다크 모드: 헤더 버튼으로 `document.documentElement.classList.toggle('dark')`

## 팁
- 브라우저에서 폰트 로드가 느릴 때는 로컬 캐시 또는 폰트 최적화 방식을 고려하세요.
- 더 정밀한 여백/라인하이트/자간이 필요하면 Figma 수치를 기준으로 Tailwind 유틸을 세분화해 적용하세요.
