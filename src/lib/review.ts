export const reviewEmail = "soslan@tuaev.com";
const subject = "Free website review";

export function websiteAddress(input: string): string | null {
  const raw = input.trim();
  if (!raw || /[\s\\]/.test(raw)) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    const labels = url.hostname.split(".");
    if (
      url.username || url.password || labels.length < 2 ||
      !labels.every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part)) ||
      !/^[a-z]{2,}$|^xn--/i.test(labels.at(-1)!)
    ) {
      return null;
    }
    // Only include the public page address, without tracking or session parameters.
    return url.origin + url.pathname;
  } catch {
    return null;
  }
}

export function reviewMessage(website: string, replyTo: string) {
  const body = [
    "Hi Soslan,",
    "",
    "I’d like a free video review of my website.",
    `Website: ${website}`,
    `Please send the video to: ${replyTo}`,
    "",
    "Thanks!",
  ].join("\r\n");

  return {
    body,
    href: `mailto:${reviewEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
