// 날짜/시간 변환 유틸
export function toUTC(date) {
  return new Date(date).toISOString();
}
export function toLocal(date) {
  return new Date(date).toLocaleString();
}
export function toISO(date) {
  return new Date(date).toISOString();
}
