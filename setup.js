#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const baseDir = __dirname;
const dirs = ["data", "components", "utils"];

// Create directories
dirs.forEach((dir) => {
  const dirPath = path.join(baseDir, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
});

console.log("Setup complete!");
