// NumberFormat이라는 새 국제화(internalization) 객체를 인스턴스화할 브라우저에서 지원하는 기능
// 가격 형식을 화폐 시장에 따라 설정 할 수 있음
export const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
