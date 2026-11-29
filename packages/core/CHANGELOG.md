# @causw/core

## 0.2.0

### Minor Changes

- a5daa7f: Calendar에 일정이 있는 날짜의 번호나 일정 블록에서 상세 다이얼로그를 열 수 있는 `onOpenDateEvents`와 필터 색상 표시용 `Calendar.CategoryDot`을 추가합니다. 파란색 일정 블록에 `blue/200`을 적용합니다.

## 0.1.0

### Minor Changes

- a1f0cca: Home v3.2 update
  - **Breaking** `@causw/core`: `CalendarEvent.type` renamed to `color` with 6 options (gray, blue, orange, red, skyblue, purple)
  - **Breaking** `@causw/core`: remove `size="lg"`
  - `@causw/core`: extract `Calendar.Nav` with `hideHeader` and controlled `month`/`onMonthChange` so the header can be sticky outside the calendar
  - `@causw/core`: add `headerAction` and `banner` slots, show adjacent-month days at 30% opacity, week row min height 80px (120px from 768px), red weekend dates, no ellipsis on event titles
  - `@causw/tokens`: add orange/skyblue/purple 100 color tokens
  - `@causw/icons`: add PcMonitor and TeamMembers colored icons

### Patch Changes

- Updated dependencies [a1f0cca]
  - @causw/tokens@0.1.0
  - @causw/icons@1.1.0

## 0.0.38

### Patch Changes

- 4e3e090: Remove unused BottomSheet handle element to fix extra top spacing above title

## 0.0.37

### Patch Changes

- 3ce80de: Add overlayClassName prop to BottomSheet.

## 0.0.36

### Patch Changes

- 922f8d5: bottom sheet ui modification

## 0.0.35

### Patch Changes

- 78bd165: safe-area-inset-bottom을 `var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))` 기준으로 통일
  - BottomSheet: content 하단 여백에 safe-area 합산
  - BottomNavigation: 하단 offset을 변수 기준으로 변경
  - Toast: viewport 위치를 알약 offset 기준으로 변경
  - Dialog: fullscreen 하단 여백에 safe-area 합산

## 0.0.34

### Patch Changes

- d60c50e: Sidebar 선택 상태 텍스트 타이포그래피를 `typo-caption-12-semibold`에서 `typo-caption-12-medium`으로 변경

## 0.0.33

### Patch Changes

- 8fa2abe: Update Sidebar with the compact desktop navigation layout and BottomNavigation
  with the floating pill layout.

  Sidebar: 64px 레일에 40x44 아이템(아이콘 + 캡션) 세로 스택 레이아웃으로 변경
  BottomNavigation: 하단 플로팅 알약 레이아웃(최대 360px, 40x44 아이템, 32px 간격)으로 변경
  Sidebar 하위 컴포넌트 7종이 전달받은 className을 덮어쓰지 않고 병합하도록 수정
  11px 캡션 토큰(fontSize `3xs`, `typo-caption-11-semibold`) 추가

- Updated dependencies [8fa2abe]
  - @causw/tokens@0.0.14
  - @causw/icons@1.0.11

## 0.0.32

### Patch Changes

- Updated dependencies [3b3d460]
  - @causw/icons@1.0.10

## 0.0.31

### Patch Changes

- Updated dependencies [0518301]
  - @causw/icons@1.0.9

## 0.0.30

### Patch Changes

- b0f0cb3: Tab에 배경/테투리 없이 텍스트로만 구성된 plain variant를 추가하고, CTAButton 높이를 48px로, underline variant 탭 텍스트를 typo-body-15-semibold로 수정했습니다.

## 0.0.29

### Patch Changes

- f23673c: 아이콘 생성 스크립트 정규식 기반으로 변경 및 typo 변경
- e329fd3: BottomSheet 스와이프 제스처 비활성화 옵션 추가
- Updated dependencies [f23673c]
  - @causw/icons@1.0.8

## 0.0.28

### Patch Changes

- 6208f24: datePicker,dropdown 컴포넌트 z인덱스 변경 가능한 구조로 refactor

## 0.0.27

### Patch Changes

- 60c36ae: 아바타 컴포넌트 size props를 number 기반으로 변경, 기본 fallback 이미지를 로고 이미지로 변경
- fbd59bf: vstack, hstack 타입 추론 제대로 되지 않는 이슈 핸들링
- e9eddc2: Avatar 제한된 경우 프로필 사진 추가

## 0.0.26

### Patch Changes

- 2c10743: resolve calendar issue(remove shadow/events alignment/add prev&next month handler props)

## 0.0.25

### Patch Changes

- Updated dependencies [be8cbea]
  - @causw/icons@1.0.7

## 0.0.24

### Patch Changes

- 3e749e0: dislog.tsx에 className return 수정
- Updated dependencies [37d5777]
  - @causw/icons@1.0.6

## 0.0.23

### Patch Changes

- Updated dependencies [7896622]
  - @causw/icons@1.0.5

## 0.0.22

### Patch Changes

- cf28fe0: add misssing icons, optimize calendar evnet text alignment, edit main white hex color, add bottom nav shadow
- db9b000: toast 로직 export 제거
- Updated dependencies [cf28fe0]
  - @causw/tokens@0.0.13
  - @causw/icons@1.0.4

## 0.0.21

### Patch Changes

- 7fe742a: toast 내부 내부 하이드레이션 에러 대응

## 0.0.20

### Patch Changes

- 9b6d47a: bottomNav 색상 수정
- 89e506f: Toaster export 추가

## 0.0.19

### Patch Changes

- 7f078d8: BottomSheet & Dialog 스타일 충돌 해결 및 Pan 기능 추가
- Updated dependencies [ad33e5e]
  - @causw/icons@1.0.3

## 0.0.18

### Patch Changes

- Updated dependencies [65a932c]
- Updated dependencies [c2b3df8]
  - @causw/icons@1.0.2

## 0.0.17

### Patch Changes

- 514f142: date-picker 컴포넌트 추가
- Updated dependencies [b66bcbf]
  - @causw/icons@1.0.1

## 0.0.16

### Patch Changes

- 409c873: [FEAT] 모바일 대응 PullToRefresh 및 Spinner 컴포넌트 구현
- 4e6fd61: feat: 글로벌 버튼 포커스 스타일 변경
- c689077: chip 디자인 변경사항 반영
- 66d061e: Skeleton Component 추가
- 2763de0: 모달 컴포넌트 디자인 변경사항 반영, btn & cta-btn cursor-pointer 적용

## 0.0.15

### Patch Changes

- Updated dependencies [5b4948a]
  - @causw/icons@1.0.0

## 0.0.14

### Patch Changes

- Updated dependencies [5eb07a9]
  - @causw/icons@0.0.11

## 0.0.13

### Patch Changes

- 4dc9805: add ommitted components on index file

## 0.0.12

### Patch Changes

- Updated dependencies [3f266d9]
  - @causw/icons@0.0.10

## 0.0.11

### Patch Changes

- bdcc874: modal,dialog,select 추가 tv 기반 내부구조 refactor
- d4f7b2e: add tab component
- 9907ea4: Separated the navbar into Sidebar and BottomNavigation components
- e242128: feat: add Calendar component
- 70de52c: Add RatioChart component
- ebf9b8f: BottomSheet 컴포넌트 및 Toast 아이콘 추가
- 8dfe3d0: dialog, dropdown, select 컴포넌트 추가
- Updated dependencies [bdcc874]
- Updated dependencies [d4f7b2e]
- Updated dependencies [8dfe3d0]
  - @causw/tokens@0.0.12

## 0.0.10

### Patch Changes

- 9a6dcb4: Add Button, CTAButton, and FloatingActionButton components
- a5620fb: Add core layout components (Box, Flex, Stack, HStack, VStack, Grid, Separator, and Spacer components)
- 92424d9: Components(chip,avatar) addition
- 9f60c3b: Toast 컴포넌트 추가
- Updated dependencies [e3b27c9]
- Updated dependencies [92424d9]
- Updated dependencies [9a6dcb4]
  - @causw/icons@0.0.9
  - @causw/tokens@0.0.11

## 0.0.9

### Patch Changes

- d028cfb: Field, Checkbox, Radio, Toggle, TexxtArea, TextInput 컴포넌트 추가
- Updated dependencies [d028cfb]
  - @causw/tokens@0.0.10

## 0.0.8

### Patch Changes

- f2e03a0: components -> core 패키지로 변경

## 0.0.6

### Patch Changes

- c0a7711: config 파일 export 위치 변경

## 0.0.5

### Patch Changes

- 334d9f7: default export 제거

## 0.0.4

### Patch Changes

- 3c60768: config 경로 문제 핸들링

## 0.0.3

### Patch Changes

- c1c42fb: 각 패키지의 사이드이펙트 명시

## 0.0.2

### Patch Changes

- 7240209: tailwindConfig가 제대로 export 되지 않았던 이슈 핸들링

## 0.0.1

### Patch Changes

- 546cb8b: tailwind preset 설정 가이드라인 추가 및 storybook에도 tailwindcss 기반의 스타일 적용
