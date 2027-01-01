# 2027-01-01 Android 비공개 테스트 제출 준비

- 한·영 방침의 시행일을 2027-01-01로 설정하고 초안 표시를 제거했습니다.
- 현재 앱에서 제거된 광고 개인정보 설정 메뉴 안내와 별도 언어·화면 설정 보관 설명을 수정했습니다.
- Android 백업 비활성화, 권한 제한, Google 테스트 광고 사용을 실제 코드에 맞춰 기재했습니다.
- 운영 광고 활성화, 향후 출시 국가 확장, iOS 제출 전 검토는 별도 작업입니다. 법적 적합성 인증을 의미하지 않습니다.

아래는 2026-12-31의 검토 기록이며 당시의 미확정 상태를 포함합니다.

# 공개 전 내용 검토

검토 기준일: 2026-12-31. 이 문서는 게시 승인이나 법적 적합성 확인을 의미하지 않습니다. 현재 개인정보처리방침은 시행일 미정인 검토용 초안입니다.

## 앱 코드에서 확인한 내용

원본 저장소: `../drawing`의 현재 작업 파일 기준. 앱 변경 시 다시 대조합니다.

| 내용 | 근거 |
| --- | --- |
| 운영자·연락처 | `apps/mobile/src/platform/support.ts` |
| 작품·즐겨찾기·도안 해제 기록·설정의 기기 내 보관과 전체 삭제 | `apps/mobile/src/repository.ts`, `apps/mobile/src/services/preferences.ts`, `apps/mobile/src/App.tsx` |
| Google 광고 동의 선택은 전체 삭제와 별도 관리 | `apps/mobile/src/repository.ts`의 `clearAll`, `apps/mobile/src/platform/ads.ts`의 `privacyOptions` |
| 설정 → 보호자 관리의 광고 개인정보 설정·전체 삭제, 외부 이동 확인 | `apps/mobile/src/screens/SettingsScreen.tsx` |
| PNG의 기기 사진 저장, Android 앱 앨범 사용 | `apps/mobile/src/platform/photos.ts` |
| 아동 대상·동의 연령 미만·일반 이용가·비개인화 광고 요청 | `apps/mobile/src/platform/ads.ts` |
| 운영 광고의 활성화 조건 | `apps/mobile/src/platform/ad-config.ts` |
| Android 자동 백업 비활성화·광고 ID 권한 제거 | `apps/mobile/android/app/src/main/AndroidManifest.xml` |
| 광고 플러그인 버전 9.1.2 | `apps/mobile/package.json` |
| 기존 개인정보 초안의 미확정 사항 | `docs/19-app-store-next-steps.md` |

즐겨찾기는 `Preferences.favorites`에 저장되고 `putPreferences`를 통해 기기에 보관됩니다. 전체 데이터 삭제 시 preferences 저장소가 비워지므로 즐겨찾기도 삭제됩니다. 전체 삭제에서는 Google 광고 동의 초기화를 호출하지 않으므로 별도 관리임을 두 언어의 방침에 명시했습니다. 광고 플러그인 버전은 네이티브 Google SDK 버전과 같지 않으므로 공식 안내에 나온 최신 버전을 설치 버전으로 기재하지 않았습니다.

## 확인된 출시 계획

- iOS·Android 모두 출시 예정입니다.
- 여러 국가에 어린이 대상으로 제공할 예정입니다. Play Console에서는 만 5세 이하와 6~8세를 선택했습니다. 구체적인 출시 국가는 아직 확정하지 않았습니다.
- 방침 시행일은 실제 공개·운영 전에 정합니다. 현재는 미정으로 유지합니다.
- 문의 메일 운영안은 일반 문의의 질문·답변을 처리 완료 후 1년 함께 보관하고, 실제 민원·분쟁 증빙은 적법한 보존 근거·범위·종료 조건을 따로 판단하는 것으로 합의했습니다. 한·영 방침에 반영했으며 [실제 관리 절차](MAIL-OPERATIONS.md)를 작성했습니다. Gmail 설정이나 자동 삭제는 실행하지 않았습니다.

## 추가로 확인한 기술 근거

| 플랫폼 | 광고 SDK | 동의 SDK | 확인 근거 |
| --- | --- | --- | --- |
| iOS | Google Mobile Ads 13.13.0 | Google UMP 3.1.0 | `apps/mobile/ios/App/App.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved` |
| Android | Google Mobile Ads `play-services-ads` 25.5.0 | Google UMP 4.0.0 | `apps/mobile/android/app/build.gradle`, `ChildrenAdMobPlugin.java`, `docs/resources/android-release-dependencies.txt`, `docs/21-android-families-check.md` |

버전은 현재 로컬 프로젝트의 고정값과 기존 의존성 보고서 기준이며, 실제 제출하는 Release 빌드에서 재확인합니다. 공식 데이터 공개 문서가 설명하는 최신 버전과 설치 버전은 다를 수 있습니다.

- iOS의 아동 대상·동의 연령 미만·일반 이용가 설정은 기존 플러그인의 네이티브 구현에 전달됩니다. Android는 앱의 로컬 `ChildrenAdMobPlugin`에서 `AgeRestrictedTreatment.CHILD`와 G 등급·개인화 비활성화를 고정하고, 초기화 후 첫 광고 요청 전에 publisher first-party ID를 끕니다.
- 배너·보상형 광고의 `npa: true`는 양쪽 네이티브 요청에 반영됩니다.
- Android는 광고 ID·Privacy Sandbox 광고 기능·위치·전화 상태 권한을 제거하며 실제 debug/release 합성 Manifest에서도 부재를 확인했습니다.
- iOS 플러그인의 현재 구현에는 `coarseLocationCollectionEnabled` 전달 코드가 확인되지 않습니다. JavaScript 설정만 보고 양쪽 SDK 모두에서 해당 API 수집을 차단했다고 단정하지 않습니다.
- 현재 확인한 네이티브 의존성 목록에는 별도의 광고 미디에이션 어댑터가 없습니다. AdMob 콘솔의 광고 소스 설정까지 확인한 것은 아닙니다.
- Google 광고 동의 선택은 앱 내부 저장소의 전체 삭제와 별도로 관리됩니다.
- Android SDK 교체에 맞춰 한·영 방침의 데이터 공개 안내 링크를 기존 SDK 공식 문서로 갱신했습니다. 이 문서는 현재 최신 25.6.0의 일반 처리를 설명하며, 실제 앱은 25.5.0이므로 문서만으로 모든 데이터 처리를 확정하지 않습니다.
- Android 운영 앱 ID와 메인·편집 배너·보상형 단위는 앱의 Git 제외 로컬 설정에 연결했습니다. iOS 앱 ID는 유지했으며 광고 정책 검토 플래그는 변경하지 않았습니다.
- `moonslab-apps/moonslab-apps.github.io`에 대한 현재 SSH 계정의 읽기 조회가 `Repository not found`로 반환되었습니다. 저장소가 없거나 현재 계정에 접근 권한이 없는 상태이며, 존재하지 않는다고 확정하지 않습니다.

## 공개 전 확정할 내용

이 목록을 지금 모두 사용자에게 제출받는 것은 아닙니다. 사용자가 결정할 내용과 계정에서 확인할 항목은 [LAUNCH.md](LAUNCH.md)에 짧게 정리했습니다. 기술 확인과 문서·파일 반영은 계속 코드 작업으로 처리합니다.

- [ ] 실제 시행일과 방침 변경 시 사전 안내 방법·기간
- [ ] AdMob에서 복사한 실제 app-ads.txt 스니펫 확보 및 `https://moonslab-apps.github.io/app-ads.txt` 게시. `moonslab-apps.github.io` 사용자 사이트 저장소에서 관리하며, drawing-support 하위 경로에만 올리지 않습니다.
- [ ] 실제 출시 국가·대상 연령과 개인정보 처리의 법적 근거
- [ ] 필요한 보호자 동의·본인/법정대리인 확인 절차. 산수 확인은 법적 동의로 취급하지 않음
- [ ] 출시 빌드의 Google Mobile Ads·UMP 버전, 미디에이션 유무, 실제 아동·개인정보 설정과 데이터 처리 항목
  - SDK 버전과 네이티브 요청 설정은 위 기술 근거에서 확인했습니다. 실제 배포 빌드·콘솔 설정·기기 동작의 일치는 공개 전 검증 항목입니다.
- [ ] 광고 관련 수신 법인·처리 목적과 근거·보관 및 삭제·처리 국가·전송 시점과 방법·국외 이전 근거·이전 거부 방법과 영향
- [x] 문의 메일의 운영 보관안과 질문·답변 공동 보존, 증빙 예외의 관리 절차를 합의하고 한·영 방침에 반영
- [ ] 위 운영안의 국가별 처리 근거·필요성 검토와 Gmail 라벨·기한 관리의 실제 적용. 1년이나 증빙 라벨 자체가 보존의 적법성을 보장하지 않음
- [ ] Gmail 문의 수신과 GitHub Pages 호스팅에 대한 실제 계약·처리/국외 이전 조건
- [ ] iOS 백업·복원 시 앱 내부 저장소가 포함되는지와 삭제 후 백업 사본 처리
- [ ] 출시 국가에서 요구하는 개인정보 담당자, 사업자 정보, 권리 구제 창구 등 추가 연락처
- [ ] 광고 개인정보 설정이 실제 배포 대상 지역과 기기에서 어떻게 표시되는지
- [ ] 최종 방침과 App Store 개인정보·Google Play 데이터 보안 신고의 일치 여부

개인정보처리방침 페이지에는 검토용 초안·시행일 미정만 표시하고, 구체적인 미확정 사항은 이 문서에서 관리합니다. 확인하지 않은 보관 기간, 법인, 처리 국가나 법적 적합성 주장은 임의로 넣지 않았습니다. 외부 업체의 방침 링크만으로 앱 운영자에게 필요한 고지 내용을 대체하지 않도록 최종 본문을 보완합니다.

## 참고한 공식 자료

- [Google iOS 광고 SDK 데이터 공개 안내](https://developers.google.com/admob/ios/privacy/data-disclosure)
- [Google Android 광고 SDK 데이터 공개 안내](https://developers.google.com/admob/android/privacy/play-data-disclosure)
- [Google 개인정보처리방침](https://policies.google.com/privacy?hl=ko)
- [GitHub 개인정보처리방침](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Google SDK의 일반적인 데이터 처리 가능성과 앱의 현재 요청 설정을 구분해 작성했습니다. 정적 지원 사이트 자체에는 광고 SDK·통계 스크립트·외부 글꼴·폼 전송을 넣지 않았습니다. 실제 GitHub Pages 접속 정보 처리는 호스팅 사업자의 방침을 함께 확인합니다.

## 문의 기록 운영안의 적용 범위

답변을 보냈다는 이유만으로 대화 원본을 없애지 않습니다. 후속 응대와 처리 내역 증빙을 위해 질문과 답변을 함께 관리하며, 불필요한 개인정보·첨부파일은 대화의 필요한 증거와 구분합니다. 실제 분쟁이 없는 모든 문의를 장래 분쟁 가능성만으로 무기한 보존하지 않습니다.

다른 서비스의 1년·2년 보관 사례는 운영안 검토 참고이며 법적 근거로 대신 사용하지 않습니다. 국내 처리 근거는 개인정보 보호법 제15조·제21조 등과 실제 처리 맥락을 대조하고, 해외 제공 범위가 확정되면 해당 지역 요건도 검토해야 합니다. 현 단계의 변경은 초안에 합의한 운영안을 반영한 것이며 시행일 확정이나 게시·메일 삭제를 수행한 것은 아닙니다.

## 표현 검토 결과

- 앱에는 이름·생년월일·연락처 입력, 카메라 촬영, 사진 가져오기 기능이 없습니다. 사진 저장 기능과 사진 수집을 구분해 설명했습니다.
- 홈페이지·문의 화면·메일 양식에 반복되던 아이 이름·얼굴 사진·신분증 관련 경고를 삭제했습니다. 앱 화면에 그런 정보가 표시되는 것으로 오해할 수 있어 구체적인 예시를 넣지 않습니다.
- 광고 데이터 처리, 문의 메일의 회신 주소·내용·첨부파일 처리, 작품 삭제 방법은 실제 기능과 관련되어 유지했습니다.
- 광고 설정 플래그·Android 앨범 생성·백업 설정 등 구현 설명과 운영 검토 지시는 이용자 본문에서 덜어냈습니다. 미확정 고지 사항을 해결한 것은 아니며, 위 공개 전 확인 목록은 계속 유효합니다.
- 이 수정은 drawing-support의 페이지와 메일 양식에만 적용했습니다. 원본 앱의 support.ts에 있는 문의 메일 문구는 수정하지 않았습니다.
