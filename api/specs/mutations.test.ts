import { api, isPost } from '../support/client';

/**
 * JSONPlaceholder fakes writes (it echoes back rather than persisting), which is
 * ideal for demonstrating request/response contract assertions on mutations.
 */
describe('JSONPlaceholder — write operations', () => {
  it('POST /posts echoes the created resource with an id', async () => {
    const payload = { title: 'quality lab', body: 'contract test', userId: 7 };
    const res = await api.post('/posts', payload);
    expect(res.status).toBe(201);
    expect(res.data).toMatchObject(payload);
    expect(typeof res.data.id).toBe('number');
  });

  it('PUT /posts/:id replaces the resource', async () => {
    const payload = { id: 1, title: 'updated', body: 'updated body', userId: 1 };
    const res = await api.put('/posts/1', payload);
    expect(res.status).toBe(200);
    expect(res.data).toMatchObject(payload);
    expect(isPost(res.data)).toBe(true);
  });

  it('PATCH /posts/:id updates a single field', async () => {
    const res = await api.patch('/posts/1', { title: 'patched title' });
    expect(res.status).toBe(200);
    expect(res.data.title).toBe('patched title');
  });

  it('DELETE /posts/:id succeeds', async () => {
    const res = await api.delete('/posts/1');
    expect(res.status).toBe(200);
  });
});
