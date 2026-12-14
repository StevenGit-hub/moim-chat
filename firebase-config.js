// 집에서 Firebase 가입 후 아래 값만 채워 넣으면 됩니다 (docs/SETUP.md 참고)
// firebaseConfig 는 공개되어도 되는 값입니다. 접근 통제는 config/firestore.rules 가 합니다.
export const firebaseConfig = {
  apiKey: "AIzaSyDdXSski1fUDXFjLIo6_raXl6jtxogWrOY",
  authDomain: "chat-fc1af.firebaseapp.com",
  projectId: "chat-fc1af",
  appId: "1:560859481802:web:fae395952d344d5d135633",
};

// 채팅에 참여할 사람 (메일은 반드시 소문자). firestore.rules 의 허용 목록과 같아야 합니다.
export const MEMBERS = [
  { email: "bbeang11@gmail.com", name: "병현" },
  { email: "sungsu.kim@dncompany.com", name: "김성수" },
];

// 멤버 관리 권한을 가진 사람 (firestore.rules 의 관리자 메일과 같아야 함)
export const ADMIN = "bbeang11@gmail.com";
// 아래 MEMBERS 는 "최초 1회 등록용"입니다. 이후 멤버 추가·삭제는 앱의 [멤버 관리]에서 합니다.

export const APP_NAME = "모임챗";
export const RETENTION_DAYS = 14;   // 이 기간이 지난 메시지는 접속할 때 자동 삭제
