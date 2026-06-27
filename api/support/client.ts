import axios from 'axios';

/** Shared HTTP client for the JSONPlaceholder REST sandbox. */
export const api = axios.create({
  baseURL: process.env.API_URL ?? 'https://jsonplaceholder.typicode.com',
  validateStatus: () => true,
  timeout: 15000,
});

/** Minimal shape assertions used across specs. */
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export function isPost(value: unknown): value is Post {
  const p = value as Post;
  return (
    typeof p?.id === 'number' &&
    typeof p?.userId === 'number' &&
    typeof p?.title === 'string' &&
    typeof p?.body === 'string'
  );
}
