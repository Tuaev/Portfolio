export const reviewEmail = "soslan@tuaev.com";

export type Plan = "Build" | "Care" | "Growth";

export function validReplyEmail(value: string) {
  const [name, domain, extra] = value.split("@");
  return value.length <= 254 && extra === undefined && !!domain && domain.includes(".") &&
    name.length <= 64 && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(name) &&
    !name.startsWith(".") && !name.endsWith(".") && !name.includes("..") &&
    domain.split(".").every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function isPlan(value: unknown): value is Plan {
  return value === "Build" || value === "Care" || value === "Growth";
}

const subjects = {
  custom: "Custom project enquiry",
  review: "Free website review",
  project: "The Local Enquiry System · Project enquiry",
};

export type Kind = keyof typeof subjects;

export function enquiryLink(kind: keyof typeof subjects, plan?: Plan) {
  const subject = kind === "project" && plan ? `${subjects.project} · ${plan}` : subjects[kind];
  return `mailto:${reviewEmail}?subject=${encodeURIComponent(subject)}`;
}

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

function draft(kind: keyof typeof subjects, lines: string[]) {
  const body = ["Hi Soslan,", "", ...lines, "", "Thanks!"].join("\r\n");
  return {
    body,
    href: `${enquiryLink(kind)}&body=${encodeURIComponent(body)}`,
  };
}

export function reviewMessage(website: string, replyTo: string) {
  return draft("review", [
    "I’d like a free video review of my website.",
    `Website: ${website}`,
    `Please send the video to: ${replyTo}`,
  ]);
}

export function customMessage(brief: string, replyTo: string, website: string | null) {
  return draft("custom", [
    "I’d like to discuss a project.",
    "",
    brief.replace(/\r?\n/g, "\r\n"),
    ...(website ? [`Current website: ${website}`] : []),
    `Please reply to ${replyTo}.`,
  ]);
}

export function projectMessage(business: string, replyTo: string, website: string | null, plan?: Plan) {
  return draft("project", [
    "I’d like to discuss The Local Enquiry System.",
    ...(plan ? [`I’m interested in the ${plan} plan.`] : []),
    "",
    business.replace(/\r?\n/g, "\r\n"),
    ...(website ? [`Current website: ${website}`] : []),
    `Please reply to ${replyTo}.`,
  ]);
}
