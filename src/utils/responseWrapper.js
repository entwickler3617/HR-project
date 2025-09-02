// 공통 Response Wrapper
export function responseWrapper(success, message, code, data = null) {
  return { success, message, code, data };
}
