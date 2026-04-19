# 하트시그널5 MD 기반 사이트

이 폴더는 `heartsignal` 디렉터리에 Markdown 기반 정적 웹사이트를 만듭니다.

## 사용 방법
1. `index.html` 파일을 브라우저에서 열거나
2. VS Code Live Server 같은 로컬 서버로 `heartsignal` 폴더를 열어 실행합니다.

## 구성
- `index.html`: 페이지 구조와 Markdown 렌더링 로직 포함
- `styles.css`: 디자인 스타일
- `script.js`: `content.md`를 불러와 `marked`로 변환하는 스크립트
- `content.md`: 실제 표시되는 Markdown 콘텐츠

## 확장하기
- `content.md` 내용을 바꾸면 사이트에 즉시 반영됩니다.
- 더 많은 인터랙티브 요소를 추가하려면 `script.js`에 필터, 카드 생성 로직을 추가하세요.
