# 어린이 색칠놀이 지원 페이지

`어린이 색칠놀이 - 그림 그리기`의 개인정보처리방침 및 문의 안내를 위한 GitHub Pages 정적 사이트입니다.

- 운영자: moonslab.apps
- 문의: moonslab.apps@gmail.com
- 게시 예정 주소: https://moonslab-apps.github.io/drawing-support/
- 현재 상태: GitHub Pages 게시용 파일 준비 완료. 개인정보처리방침은 시행일 미정인 검토용 초안입니다.

## 로컬 미리보기

이 저장소에서 다음 명령을 실행합니다. 별도 패키지 설치나 빌드가 필요하지 않습니다.

```sh
python3 -m http.server 4174 --bind 127.0.0.1
```

브라우저에서 다음 주소를 엽니다.

- 홈: http://127.0.0.1:4174/
- 개인정보처리방침: http://127.0.0.1:4174/privacy/
- 문의: http://127.0.0.1:4174/contact/
- 영어 홈: http://127.0.0.1:4174/en/
- 영어 개인정보처리방침: http://127.0.0.1:4174/en/privacy/
- 영어 문의: http://127.0.0.1:4174/en/contact/

각 페이지의 언어 링크로 같은 내용의 한국어·영어 페이지를 오갈 수 있습니다. 영어 페이지는 현재 한국어 본문을 그대로 번역했으며, 한국어 본문을 수정할 때 대응하는 `en/` 페이지도 함께 수정합니다. 영어 앱 이름과 메뉴 용어는 앱의 영어 번역에 맞췄습니다. 개인정보처리방침의 초안 상태도 두 언어에 동일하게 적용됩니다.

모든 내부 경로는 상대 경로입니다. GitHub Pages의 `/drawing-support/` 하위 경로에서도 동작하며, JavaScript를 꺼도 본문과 링크, 이메일 작성, FAQ는 사용할 수 있습니다. 이메일 복사는 보안 컨텍스트에서 지원되는 브라우저에만 표시됩니다. 문의 버튼은 메일 작성 화면만 열고 자동 발송하지 않습니다.

## 파일 구성

```text
index.html                지원 홈 및 자주 묻는 질문
privacy/index.html        개인정보처리방침 초안
contact/index.html        이메일 문의와 작성 안내
en/index.html             영어 지원 홈
en/privacy/index.html     영어 개인정보처리방침
en/contact/index.html     영어 문의
assets/styles.css         반응형 공통 스타일
assets/support.js         이메일 주소 복사
assets/app-icon.png       앱과 동일한 메인 아이콘
assets/fonts/             앱에서 사용하던 Jua 글꼴과 OFL 라이선스
REVIEW.md                 근거 자료와 공개 전 확정할 사항
LAUNCH.md                 사용자 결정과 출시 준비 순서
MAIL-OPERATIONS.md        문의·답변의 보관과 증빙 기록 관리 절차
.nojekyll                 정적 파일 그대로 게시
```

## 남은 준비

사용자가 나중에 결정할 항목과, 정보를 받은 뒤 코드 작업으로 마무리할 항목은 [LAUNCH.md](LAUNCH.md)를 확인합니다. 현재 계획은 iOS·Android 모두, 여러 국가의 어린이 대상이며 시행일·세부 출시 국가·대상 연령대는 미정입니다.

## 공개 준비가 끝난 뒤

현재 개인정보처리방침은 시행일 미정인 **검토용 초안**입니다. `REVIEW.md`의 미확정 내용을 실제 운영에 맞춰 반영한 다음 공개합니다. 검색 제외용 `noindex, nofollow`가 한국어·영어 HTML 파일에 들어 있으며, 검색 노출을 원할 때 제거합니다. 이것은 접근 제한 기능이 아닙니다.

1. 개인정보처리방침을 확정하고 초안 안내 및 검토 문구를 갱신합니다.
2. 승인한 파일만 커밋하고 GitHub에 push합니다.
3. 저장소의 **Settings → Pages → Deploy from a branch → main → /(root) → Save**로 설정합니다. 실제 기본 브랜치가 다르면 해당 브랜치를 선택합니다.
4. 공개된 개인정보처리방침·문의 URL이 휴대폰에서도 열리는지 확인합니다.
5. 앱의 `VITE_PRIVACY_POLICY_URL`에 아래 주소를 넣습니다. 이 저장소 작업에서는 앱 설정을 수정하지 않았습니다.

```dotenv
VITE_PRIVACY_POLICY_URL=https://moonslab-apps.github.io/drawing-support/privacy/
```

스토어 지원 URL은 `https://moonslab-apps.github.io/drawing-support/contact/`를 사용할 수 있습니다.

앱 소스는 별도의 `drawing` 저장소에 있습니다. 이 사이트에는 앱 코드나 운영 환경 파일을 복사하지 않았습니다. `REVIEW.md`는 운영 검토용 문서이며 사이트 메뉴에서 연결하지 않습니다. GitHub Pages는 저장소의 정적 파일을 공개할 수 있으므로 이 파일에도 비밀 정보를 넣지 마세요.

## AdMob app-ads.txt

방침·지원 페이지의 `/drawing-support/` 경로와 별도로, app-ads.txt는 개발자 웹사이트 도메인 루트에서 제공해야 합니다.

- 게시 경로: `https://moonslab-apps.github.io/app-ads.txt`
- 관리할 저장소: `moonslab-apps/moonslab-apps.github.io` 사용자 사이트 저장소
- 파일 내용: AdMob의 app-ads.txt 설정 화면에서 복사한 실제 코드 스니펫. 다른 광고 네트워크를 사용하면 해당 네트워크의 승인된 판매자 항목도 확인합니다.

실제 게시자 스니펫을 받기 전이므로 예시 ID나 빈 app-ads.txt를 만들지 않았습니다. 이 작업에서는 사용자 사이트 저장소 생성·수정·게시를 하지 않았습니다.
