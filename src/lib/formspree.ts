type FormspreePayload = Record<string, string | number | boolean>;

export class FormspreeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FormspreeError';
  }
}

/**
 * POST JSON to a Formspree form URL (e.g. https://formspree.io/f/xxxx).
 */
export async function submitToFormspree(
  endpoint: string,
  data: FormspreePayload,
): Promise<void> {
  const url = endpoint.trim();
  if (!url) {
    throw new FormspreeError(
      'This form is not connected yet. Please call or email us directly.',
    );
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });

  const text = await response.text();
  let body: { ok?: boolean; error?: string; errors?: { message: string }[] } = {};
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    const lower = text.toLowerCase();
    if (lower.includes('not yet connected') || lower.includes('form not found')) {
      throw new FormspreeError(
        'This form is pending activation in Formspree. Please confirm the form in your Formspree dashboard, then try again.',
      );
    }
  }

  if (!response.ok || body.ok === false) {
    const detail =
      body.error ??
      body.errors?.map((e) => e.message).join(', ') ??
      'Unable to send your message. Please try again.';
    throw new FormspreeError(detail);
  }
}

export function getFormspreeErrorMessage(error: unknown): string {
  if (error instanceof FormspreeError) return error.message;
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
}
