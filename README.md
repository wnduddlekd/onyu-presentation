# 온유 · AI 카페 키오스크 발표 페이지

스크롤 한 번에 한 장씩 넘어가는 발표용 웹페이지예요. 빌드 없이 `index.html`을 브라우저로 열면 바로 동작해요.

## 구조
- `index.html` — 13장의 슬라이드 마크업
- `css/style.css` — 공통 스타일, 스크롤 스냅, 반응형
- `js/main.js` — 페이지 점 이동, 쪽수 표시, 키보드 이동, AI 음성 주문 데모
- `images/` — 캐릭터, 음료, IA, User Flow 이미지

## 조작
- 마우스 휠·트랙패드: 한 장씩 넘김
- ↓ / PageDown / Space: 다음 장, ↑ / PageUp: 이전 장, Home / End: 처음 / 마지막
- 오른쪽 점: 해당 장으로 이동

## 소개 영상 넣기
`videos/intro.mp4`를 넣고, `index.html`의 `intro-video` 위 주석대로 div를 `<video>` 태그로 바꾸면 돼요.

## 배포
Vercel에 폴더째 올리면 정적 사이트로 바로 배포돼요 (Framework Preset: Other).
