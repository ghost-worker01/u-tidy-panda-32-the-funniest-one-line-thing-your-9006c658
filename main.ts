import { mkdirSync, writeFileSync } from "node:fs";

// A dying laptop spends its final percent on one act of spite:
// sharing the one tab its owner never wanted the meeting to see.
const line =
  "Flickering at 1%, I screen-shared 'how to ask my boss for a raise' to the meeting. He said: 'Go on.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
