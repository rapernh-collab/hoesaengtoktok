# 회생톡톡 · 개인회생·채무 현실 계산기

개인회생 예상 변제금·탕감률·청산가치 충족 여부를 브라우저에서만 계산하는 무료 모의 계산기입니다.

- 라이브: https://rapernh-collab.github.io/hoesaengtoktok/
- 유튜브: https://www.youtube.com/@hoesaengtoktok

## 구성 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 본문·메타 태그(OG 이미지 절대 URL, canonical 포함) |
| `style.css` | 스타일 |
| `app.js` | 계산 로직, 체크리스트, 쇼츠 목록(`YOUTUBE_VIDEOS`), 문의 폼 |
| `logo.png`, `favicon.png`, `og-image.jpg` | 로고·파비콘·공유 썸네일 |
| `.nojekyll` | GitHub Pages Jekyll 빌드 생략용 |

## 쇼츠 영상 추가 방법

`app.js` 맨 위의 `YOUTUBE_VIDEOS` 배열에 영상 정보를 한 줄 추가하고 커밋·푸시하면 됩니다.

```js
var YOUTUBE_VIDEOS = [
  { id: '유튜브영상ID11자리', ep: 'EP.01', title: '영상 제목', summary: '카드 한 줄 설명', tag: '변제기간' }
];
```

`id`는 유튜브 주소 `watch?v=` 뒤의 11자리입니다. 비어 있거나 형식이 맞지 않으면 자동으로 건너뜁니다.

## 문의 폼

GitHub Pages는 서버 기능이 없어 문의를 직접 접수하지 않습니다. ‘문의 내용 정리하기’를 누르면
입력한 내용이 보내기 좋게 정리되고 [내용 복사] 버튼으로 복사해 유튜브 채널(@hoesaengtoktok)의
댓글이나 커뮤니티 탭에 붙여넣을 수 있습니다. (이메일 안내는 준비 중)

## 배포

`main` 브랜치 루트가 GitHub Pages로 게시됩니다. 수정 후 `git push` 하면 1~2분 안에 반영됩니다.
