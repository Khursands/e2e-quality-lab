import { api, isPost } from '../support/client';

describe('JSONPlaceholder — /posts contract', () => {
  it('GET /posts returns a non-empty array of well-formed posts', async () => {
    const res = await api.get('/posts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.data)).toBe(true);
    expect(res.data.length).toBeGreaterThan(0);
    expect(res.data.every(isPost)).toBe(true);
  });

  it('GET /posts/:id returns the requested resource', async () => {
    const res = await api.get('/posts/1');
    expect(res.status).toBe(200);
    expect(res.data.id).toBe(1);
    expect(isPost(res.data)).toBe(true);
  });

  it('GET /posts/:id for a missing id returns 404', async () => {
    const res = await api.get('/posts/999999');
    expect(res.status).toBe(404);
  });

  it('supports filtering by userId', async () => {
    const res = await api.get('/posts', { params: { userId: 1 } });
    expect(res.status).toBe(200);
    expect(res.data.every((p: { userId: number }) => p.userId === 1)).toBe(true);
  });

  it('exposes nested comments for a post', async () => {
    const res = await api.get('/posts/1/comments');
    expect(res.status).toBe(200);
    expect(res.data[0]).toHaveProperty('email');
  });
});
