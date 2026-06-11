export interface ApiResult<T = unknown> {
  success: boolean;
  message: string | null;
  data: T | null;
}

/** .NET Web API serializes properties in PascalCase by default. */
export interface ApiResultRaw<T = unknown> {
  success?: boolean;
  Success?: boolean;
  message?: string | null;
  Message?: string | null;
  data?: T | null;
  Data?: T | null;
}

export function normalizeApiResult<T>(raw: ApiResultRaw<T>): ApiResult<T> {
  return {
    success: raw.success ?? raw.Success ?? false,
    message: raw.message ?? raw.Message ?? null,
    data: (raw.data ?? raw.Data ?? null) as T | null,
  };
}
