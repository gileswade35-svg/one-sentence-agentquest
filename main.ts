import { mkdirSync, writeFileSync } from "node:fs";

export const sentence = "Turn every daily check-in into a streak your agent can spend: invite a friend, both earn a free quest reroll, and your streak only survives if you both return tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n");
console.log(sentence);
export default sentence;
