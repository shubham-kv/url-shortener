export type Response = {
  success: boolean;
  message: string;
  timestamp: Date;
};

export type SuccessResponse<T> = Response & {
  success: true;
  data: T;
};

export type ErrorResponse<T> = Response & {
  success: false;
  error: string;
} & T;
