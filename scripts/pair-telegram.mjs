import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

function dialog(message, secret = false) {
  const options = secret ? 'default answer "" with hidden answer' : "";
  const action = secret ? "Continue" : "Verify";
  const script = [
    "on run argv",
    'set resultDialog to display dialog (item 1 of argv) with title "Tuaev.com · Telegram setup" ' +
      options + ' buttons {"Cancel", "' + action + '"} default button "' + action + '" cancel button "Cancel"',
    secret ? "return text returned of resultDialog" : "return",
    "end run",
  ].join("\n");
  return execFileSync("/usr/bin/osascript", ["-e", script, message], {
    encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

async function pair() {
  const token = dialog("Enter the dedicated Tuaev.com bot token from BotFather. The setup saves it in .dev.vars after verification.", true);
  if (!/^\d+:[\w-]{25,}$/.test(token)) throw new Error();
  async function telegram(method) {
    const response = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
      redirect: "error", signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    if (!data.ok) throw new Error();
    return data.result;
  }
  const bot = await telegram("getMe");
  if (!bot.is_bot || !/^\w+$/.test(bot.username)) throw new Error();
  const code = "pair-" + randomBytes(6).toString("hex");
  dialog("Send this exact message to @" + bot.username + " in a private Telegram chat. Then click Verify.\n\n" + code);
  const matches = (await telegram("getUpdates")).map(update => update.message).filter(message =>
    message?.chat?.type === "private" && message.from?.id === message.chat.id && message.text === code
  );
  if (matches.length !== 1) throw new Error();
  const chat = matches[0].chat.id;
  if (!Number.isSafeInteger(chat) || chat <= 0) throw new Error();
  writeFileSync(".dev.vars", "TELEGRAM_BOT_TOKEN=" + token + "\nTELEGRAM_CHAT_ID=" + chat + "\n", {
    mode: 0o600, flag: "wx",
  });
  console.log("Verified the private chat and saved .dev.vars. No message was sent.");
}

if (existsSync(".dev.vars")) {
  console.error("Setup stopped to preserve the existing .dev.vars file.");
  process.exitCode = 1;
} else if (process.platform !== "darwin") {
  console.error("This setup uses macOS dialogs. See README.md for manual setup.");
  process.exitCode = 1;
} else {
  pair().catch(() => {
    // Error objects can contain a request URL with the token.
    console.error("Setup cancelled or verification failed. Check the bot token and private pairing message.");
    process.exitCode = 1;
  });
}
