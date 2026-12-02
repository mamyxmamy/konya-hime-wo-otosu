// ============================================================
// 『今夜、姫を堕とす』 ランキング用 Firebase 設定
// ============================================================
// プロジェクト: konya-hime-wo-otosu（『Enemy Pipeline』正式版とは分離。設計書 K-2）
// 匿名認証 ON／Firestore 本番モード（東京）／コレクション `scores`
//   読取：全員可
//   作成：匿名認証必須。name（string・20文字以内）／score（int・0以上1000000未満）
//         ／word（string・4文字以内）／ts のみ許可。更新・削除は禁止。
//
// index.html 側の連携方式（SDK不使用・REST のみ）:
//   - 匿名サインイン：Identity Toolkit REST（accounts:signUp）で idToken を取得し、
//     トークンと refresh_token を localStorage に保存。期限切れ時は securetoken で更新。
//   - スコア送信：クリア時の名前確定タイミングで Firestore REST へ POST。
//   - ランキング取得：Firestore REST の runQuery（score 降順・上限50件）。
//   - 取得失敗・オフライン時はローカル履歴表示にフォールバックする。
// ============================================================

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCMvHMRNPAfj4uoSbm_kNzSQkGiLl5pD34",
  authDomain: "konya-hime-wo-otosu.firebaseapp.com",
  projectId: "konya-hime-wo-otosu",
  storageBucket: "konya-hime-wo-otosu.firebasestorage.app",
  messagingSenderId: "144092569626",
  appId: "1:144092569626:web:4e49ac8100c739e941b1a3"
};
window.FIREBASE_ENABLED = true;
