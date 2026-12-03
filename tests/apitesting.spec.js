import { test, expect } from '@playwright/test';

test('GET', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts');
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log("Total posts:", body.length);
  expect(body.length).toBeGreaterThan(0);
});

test('POST', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: "Learning Playwright Automation",
      body: "This was recently created",
      userId: 121
    }
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  console.log("Created Post ID:", body.id);
  expect(body).toHaveProperty('id');
  expect(body.title).toBe('Learning Playwright Automation');
});

test('PUT', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: {
        id: 1,
      title: "This is API automation",
      body: "This was recently updated",
      userId: 121
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  console.log("Updated Post title:", body.title);
  expect(body.title).toBe('This is API automation');
});

test('DELETE', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);
  console.log("Post deleted Sucesssfully");
});