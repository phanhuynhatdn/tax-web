import axios, { AxiosError, HttpStatusCode, type AxiosInstance } from 'axios';
import { isAxiosUnauthorizedError } from './utils';
import type { ErrorResponse } from 'src/types/utils.type';

export class Http {
  instance: AxiosInstance;
  constructor() {
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_BACKEND_URL,
      timeout: 120000,
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
        'x-tenant': import.meta.env.VITE_X_TENANT,
      },
    });
    this.instance.interceptors.request.use(
      (config) => {
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    this.instance.interceptors.response.use(
      (response) => {
        return response;
      },
      (error: AxiosError) => {
        if (
          ![
            HttpStatusCode.UnprocessableEntity,
            HttpStatusCode.Unauthorized,
          ].includes(error.response?.status as number)
        ) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const data: any | undefined = error.response?.data;
          const message = data?.message || error.message;
          console.log(message);
          // toast.error(message)
        }

        if (
          isAxiosUnauthorizedError<
            ErrorResponse<{ name: string; message: string }>
          >(error)
        ) {
        }
        return Promise.reject(error);
      }
    );
  }
}
const http = new Http().instance;
export default http;
