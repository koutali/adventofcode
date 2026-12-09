const message = new Map<string, string>([
  ["project", "TypeScript"],
  ["status", "ready"],
]);

console.log(`${message.get("project")} project is ${message.get("status")}!`);
