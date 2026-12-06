/** Corpo de erro documentado pela API (ApiErrorResponse) para respostas 400/404/500. */
export class ErroApi {
  status!: number;
  timestamp!: string;
  message!: string;
}
