// Validation 유틸
export function validateEmail(email) {
  return /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
}
export function validatePhone(phone) {
  return /^01[0-9]-\d{3,4}-\d{4}$/.test(phone);
}
export function validateSSN(ssn) {
  return /^\d{6}-\d{7}$/.test(ssn);
}
export function validateEmpNo(empNo) {
  return /^E\d{5}$/.test(empNo);
}
