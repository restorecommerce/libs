export class Mutex<T extends any = void> {
  private promise: Promise<T>;
  private _resolve: (t: T) => void;
  private _reject: (r: any) => void;

  constructor(
    timeout = 0,
  ) {
    this.promise = new Promise((resolve, reject) => {
      this._resolve = resolve;
      this._reject = reject;
      if (timeout > 0) {
        setTimeout(reject, timeout)
      }
    });
  }

  public get resolve() {
    return this._resolve;
  }

  public get reject() {
    return this._reject;
  }

  async claim() {
    return await this.promise;
  }
}