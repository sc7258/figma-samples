# Simple ToDo (React + Tailwind) + Figma 연동

React(Vite)와 Tailwind CSS로 만든 간단한 ToDo 앱입니다. Figma에서 디자인 데이터를 가져오는 스크립트를 포함하고 있어 특정 프레임(화면)을 기준으로 UI를 정밀하게 맞출 수 있습니다.

> 웹 앱 관련 자세한 실행/빌드 가이드는 `web/readme.md`를 참고하세요.

## 개요

- 앱 코드: `web/` (상세: `web/readme.md`)
- Tailwind 테마 확장: `brand`, `muted`, `ink`
- Figma 도구: `tools/`
  - `fetch-figma.mjs`: Figma 파일/선택 노드(+선택적으로 SVG) 가져오기
  - `list-frames.mjs`: 로컬 JSON에서 모든 Frame ID 나열
  - `bootstrap.sh`: 의존성 설치 + Figma 데이터 동기화를 한 번에 수행

## 요구 사항

- Node.js 18+ 및 npm
- Figma API 토큰(디자인 동기화 시 필요)

## 빠른 시작

1) 의존성 설치 및(선택) Figma 데이터 가져오기

```
chmod +x tools/bootstrap.sh
./tools/bootstrap.sh
```

- `web/` 내부에서 `npm install` 실행
- `figma.config.json`이 있으면 해당 설정으로 Figma 데이터 동기화 시도(없어도 진행됨)

2) 웹 앱 실행 방법은 `web/readme.md`를 참고하세요.

## Figma 설정

1) 샘플 설정 파일 복사

```
cp figma.config.sample.json figma.config.json
```

2) `figma.config.json` 값 채우기

- `token`: 개인 Figma Personal Access Token
- `fileKey`: Figma 파일 키(공유 URL 일부)
- `nodeIds`: 동기화할 프레임 ID 배열(예: `"1:2"`)
- `exportSvgs`: `true`면 `nodeIds`에 지정된 노드의 SVG를 다운로드

3) 민감 정보는 커밋 금지

- `figma.config.json`은 `.gitignore`에 포함되어 있습니다.
- 다른 사람용으로는 `figma.config.sample.json`만 커밋하세요.

## Figma에서 데이터 가져오기

한 번만 실행하여 최신 데이터를 갱신할 때:

```
node tools/fetch-figma.mjs
```

- 기본 출력 경로는 `web/design/`입니다(bootstrap 스크립트 사용 시).
- 수동 실행 시 출력 경로를 지정할 수 있습니다:

```
node tools/fetch-figma.mjs --out web/design
```

- 결과물: `web/design/file.json`(파일 전체 트리), `web/design/nodes.json`(선택 노드)
- `exportSvgs`가 `true`이면 `web/design/svgs/`에 SVG를 다운로드합니다.

## 프레임 ID 찾기

- Figma UI에서: 프레임 선택 → 우클릭 → Copy/Paste as → Copy link → URL의 `node-id=...` 확인 (`1%3A2` → `1:2`).
- 로컬 파일에서:

```
# web/design/file.json이 있으면 자동 사용
node tools/list-frames.mjs

# 또는 직접 경로 지정
node tools/list-frames.mjs web/design/file.json
```

예시 출력:

```
1:2	Page 1 / MAIN (Light scheme)
18:475	Page 1 / MAIN (Light scheme)
18:886	Page 1 / MAIN (Light scheme)
```

이 ID들을 `figma.config.json`의 `nodeIds`에 넣어 동기화 대상 프레임을 지정합니다.

## 스크립트

- `tools/bootstrap.sh`: `web/` 의존성 설치 + Figma 동기화 일괄 실행
- `tools/fetch-figma.mjs`: 파일/노드(+SVG) 다운로드
- `tools/list-frames.mjs`: 기존 `design/file.json`에서 프레임 나열

## 프로젝트 구조

```
.
├─ web/                  # React + Tailwind 앱
│  ├─ src/
│  │  ├─ components/    # Header, SearchBar, FilterTabs, TodoInput, TodoItem, TodoList
│  │  ├─ App.jsx
│  │  └─ index.css
│  ├─ index.html
│  ├─ tailwind.config.js
│  └─ package.json
├─ tools/                # Figma/부트스트랩 스크립트
├─ web/design/           # Figma JSON 및 SVG(옵션)
├─ figma.config.sample.json
└─ .gitignore
```

## 참고 사항

- 디자인 싱크: 기본적으로 `MAIN (Light scheme)` 프레임을 기준으로 맞춰져 있습니다. 필요한 프레임을 더 추가하고 토큰/간격을 보정해 1:1에 가깝게 만들 수 있습니다.
- 비밀 관리: 실제 Figma 토큰은 절대 커밋하지 마세요. 샘플 파일만 커밋하고 로컬에서 `figma.config.json`을 사용하세요.
- Git 무시: `web/node_modules` 및 빌드 산출물은 `.gitignore`에 포함되어 있습니다.

## 추가 문서
- Admin 추가 가이드: `docs/web-admin.md`

## 문제 해결

- `bootstrap.sh` 실행 권한 오류
  - `bash tools/bootstrap.sh` 또는 `chmod +x tools/bootstrap.sh` 후 실행
- Figma 동기화 네트워크 오류
  - 토큰/파일 키를 확인하고 네트워크 접근이 허용되는 환경인지 점검
- 다른 프레임이 동기화됨
  - `tools/list-frames.mjs`로 ID를 확인하고 `nodeIds`를 수정한 뒤 다시 실행
