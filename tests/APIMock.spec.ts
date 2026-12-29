import { test, expect } from '@playwright/test';

const REPO = 'PlaywrightAPI';
const USER = 'waradraghavendra';

test('should create a bug report', async ({ request }) => {
  const createResponse = await request.post(`/repos/${USER}/${REPO}/issues`, {
    data: {
      title: '1st Issue',
      body: 'Bug description',
    }
  });
  if (!createResponse.ok()) {
    throw new Error(`GitHub API issue creation failed (HTTP ${createResponse.status()}): ${await createResponse.text()}`);
  }
  expect(await createResponse.json()).toEqual(expect.objectContaining({
    title: '1st Issue',
    body: 'Bug description'
  }));
});