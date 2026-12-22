// Candy 信箱投稿設定
// 之後接真後端（例如 Formspree / Google Apps Script / 自家 API）時，
// 將 endpoint 填入 formEndpoint，表格就會改用 POST 提交，唔再用 mailto。
window.CANDY_CONFIG = {
  formEndpoint: "", // 例："https://formspree.io/f/xxxxxxxx"
  contactEmail: "hello@candyso.com" // mailto fallback 收件地址，請改成真實信箱
};
