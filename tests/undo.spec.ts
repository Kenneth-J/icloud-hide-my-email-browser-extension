import { expect } from '@playwright/test';
import { appendToForm, test, type Extension } from './extension';
import { suggestion } from './mock';

async function reserve({ website }: Extension) {
  const field = website.getByLabel('Email');
  await field.click();
  await website.getByRole('button', { name: suggestion }).click();
  await expect(field).toHaveValue(suggestion);
  const undo = website.getByRole('button', { name: /Undo/ });
  await expect(undo).toBeEnabled();
  return { field, undo };
}

const isActive = ({ account }: Extension) =>
  account.emails.find((email) => email.hme === suggestion)?.isActive;

test('undo deactivates the address, restores the field and allows a new suggestion', async ({
  extension,
}) => {
  const { website, account } = extension;
  await website.getByLabel('Email').fill('typed@example.test');
  const { field, undo } = await reserve(extension);
  await undo.click();
  await expect(field).toHaveValue('typed@example.test');
  await expect(website.getByRole('button')).toHaveCount(0);
  expect(isActive(extension)).toBe(false);
  expect(await website.evaluate('window.events.slice(-2)')).toEqual([
    'input',
    'change',
  ]);
  account.suggestions = ['violet@example.test'];
  await field.blur();
  await field.click();
  await expect(
    website.getByRole('button', { name: 'violet@example.test' })
  ).toBeEnabled();
});

test('a synthetic click cannot undo a reservation', async ({ extension }) => {
  const { undo } = await reserve(extension);
  await undo.evaluate((button: HTMLButtonElement) => button.click());
  await extension.website.waitForTimeout(500);
  expect(isActive(extension)).toBe(true);
  await expect(undo).toBeEnabled();
});

for (const action of ['leaving', 'editing'] as const) {
  test(`${action} the field accepts the address`, async ({ extension }) => {
    const { field, undo } = await reserve(extension);
    if (action === 'leaving') await field.blur();
    else await field.pressSequentially('x');
    await expect(undo).toHaveCount(0);
    expect(isActive(extension)).toBe(true);
  });
}

test('leaving the field during undo still removes the address', async ({
  extension,
}) => {
  const { website, account } = extension;
  await appendToForm(website, '<label>Backup<input type="email"></label>');
  const { field, undo } = await reserve(extension);
  account.pauseNext('alias change');
  await undo.click();
  await expect(website.getByRole('button', { name: /Loading/ })).toBeDisabled();
  await website.getByLabel('Backup').click();
  account.resume();
  await expect(field).toHaveValue('');
  await expect(website.getByLabel('Backup')).toHaveValue('');
  expect(isActive(extension)).toBe(false);
});

test('a failed undo keeps the address and shows the error', async ({
  extension,
}) => {
  extension.account.rejectChange = true;
  const { field, undo } = await reserve(extension);
  await undo.click();
  await expect(
    extension.website.getByRole('button', { name: /Failed to deactivate/ })
  ).toBeDisabled();
  await expect(field).toHaveValue(suggestion);
  expect(isActive(extension)).toBe(true);
});
