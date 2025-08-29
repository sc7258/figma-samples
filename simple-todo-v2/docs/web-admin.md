# Web-Admin 추가 가이드

`web-admin` 앱을 기존 구조와 동일한 방식(React + Vite + Tailwind, Figma 연동 스크립트 재사용)으로 구성하는 절차입니다.

## 구조 원칙
- 공통 스크립트: `tools/` 재사용 (`fetch-figma.mjs`, `list-frames.mjs`, `bootstrap.sh`).
- 앱별 디자인 산출물: `web/design/`, `web-admin/design/`처럼 앱별 폴더 분리.
- 앱별 설정: `figma.web.json`, `figma.admin.json`처럼 분리하고, 실제 파일은 `.gitignore` 대상. 샘플은 `*.sample.json` 커밋.

## 1) Web-Admin 스캐폴딩
Vite(React)로 프로젝트 생성 후 Tailwind 설정을 합니다.

```
npm create vite@latest web-admin -- --template react

cd web-admin
npm install

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Tailwind 설정(`tailwind.config.js`)의 `content` 경로에 `./index.html`, `./src/**/*.{js,jsx,ts,tsx}`를 포함시키고, 필요한 테마(brand/muted 등)를 `web`과 유사하게 추가합니다.

## 2) Figma 설정 파일 분리
샘플을 만들고, 실제 파일은 로컬에서만 유지합니다.

```
cp figma.config.sample.json figma.admin.sample.json

cp figma.admin.sample.json figma.admin.json
# figma.admin.json 내용을 web-admin용으로 수정
# - token: Figma Personal Access Token(또는 FIGMA_TOKEN 환경변수 사용)
# - fileKey: web-admin에 해당하는 Figma 파일 키
# - nodeIds: web-admin에서 사용할 프레임 ID 배열
# - exportSvgs: 필요한 경우 true
```

`.gitignore`에 `figma.admin.json`도 포함하는 것을 권장합니다.

## 3) Figma 동기화 (앱별 출력 분리)
기존 스크립트를 그대로 사용하되 출력 경로를 `web-admin/design`으로 지정합니다.

```
node tools/fetch-figma.mjs --config figma.admin.json --out web-admin/design
```

- 결과물: `web-admin/design/file.json`, `web-admin/design/nodes.json`
- `exportSvgs: true`면 `web-admin/design/svgs/`에 SVG가 저장됩니다.

프레임 ID를 모를 경우:

```
node tools/list-frames.mjs web-admin/design/file.json
```

## 4) npm 스크립트(선택)
루트 또는 각 앱에 편의 스크립트를 추가할 수 있습니다.

예: 루트 `package.json`에 추가
```
{
  "scripts": {
    "figma:pull:web": "node tools/fetch-figma.mjs --config figma.config.json --out web/design",
    "figma:pull:admin": "node tools/fetch-figma.mjs --config figma.admin.json --out web-admin/design"
  }
}
```

## 5) 운영 팁
- 토큰 보안: 실제 토큰은 커밋하지 말고 `.env`의 `FIGMA_TOKEN` 환경변수 사용을 권장합니다(스크립트가 지원).
- 디자인 기준: web과 admin의 기준 프레임을 각각 명확히 정해 픽셀 수치(여백/반경/라인하이트 등)를 일관되게 맞춥니다.
- 에셋 재사용: 공통 아이콘/일러스트는 별도 패키지나 폴더로 분리해도 좋지만, 우선은 각 앱 `design/svgs/`에 저장해 충돌을 피합니다.

