# FluxNote - 반응형 메모 앱

React를 사용하여 구축된 반응형 메모 앱입니다.

## 기능

- ✅ 새로운 노트 작성
- ✅ 기존 노트 수정
- ✅ 노트 저장 및 삭제
- ✅ 제목 또는 내용으로 노트 검색
- ✅ 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)
- ✅ 로컬 스토리지를 사용한 데이터 영구 저장

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm start

# 프로덕션 빌드
npm run build
```

## 기술 스택

- React 18.2.0
- Create React App
- CSS3 (반응형 디자인)
- LocalStorage API

## 프로젝트 구조

```
src/
  ├── components/
  │   ├── NoteList.js       # 노트 목록 컴포넌트
  │   ├── NoteList.css
  │   ├── NoteEditor.js     # 노트 편집기 컴포넌트
  │   ├── NoteEditor.css
  │   ├── SearchBar.js      # 검색 바 컴포넌트
  │   └── SearchBar.css
  ├── App.js                # 메인 앱 컴포넌트
  ├── App.css
  ├── index.js              # 진입점
  └── index.css
```
내용 추가
