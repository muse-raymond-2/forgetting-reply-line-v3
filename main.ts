import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse: the reply existed, it just never left the camera roll.
const line =
  "I typed the perfect reply, screenshotted it to send later, then spent three days admiring it in my camera roll like a framed diploma.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
