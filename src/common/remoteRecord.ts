export class RemoteRecord {
  static readonly SUCCESS_CODE = 200

  static success(): ResRecord<null>
  static success<T>(data: T): ResRecord<T>
  static success<T>(msg: string, data: T): ResRecord<T>
  static success<T>(arg1?: string | T, arg2?: T): ResRecord<T | null> {
    if (typeof arg1 === 'string') {
      return { code: RemoteRecord.SUCCESS_CODE, msg: arg1, data: (arg2 ?? null) as T | null }
    }
    if (typeof arg1 === 'undefined') {
      return { code: RemoteRecord.SUCCESS_CODE, msg: 'ok', data: null }
    }
    return { code: RemoteRecord.SUCCESS_CODE, msg: 'ok', data: arg1 }
  }

  static fail(code: number): ResRecord<null>
  static fail(code: number, msg: string): ResRecord<null>
  static fail<T>(code: number, msg: string, data: T): ResRecord<T>
  static fail<T>(code: number, msg?: string, data?: T): ResRecord<T | null> {
    return { code, msg: msg ?? '', data: (data ?? null) as T | null }
  }

  static isSuccess(record: Pick<ResRecord<unknown>, 'code'>): boolean {
    return record.code === RemoteRecord.SUCCESS_CODE
  }

  static isSuccessWithData(record: ResRecord<unknown>): boolean {
    return RemoteRecord.isSuccess(record) && record.data !== null && record.data !== undefined
  }
}
