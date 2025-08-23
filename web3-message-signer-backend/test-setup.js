#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const requiredFiles = [
  'src/app.js',
  'src/server.js',
  'src/services/signatureService.js',
  'src/controllers/signatureController.js',
  'src/routes/signature.js',
  'src/middleware/errorHandler.js',
  'src/middleware/notFoundHandler.js',
  'src/middleware/validateRequest.js',
  'src/config/index.js',
  'src/utils/logger.js',
  'tests/setup.js',
  'tests/services/signatureService.test.js',
  'tests/integration/signature.test.js',
  'package.json',
  'README.md',
  'Dockerfile',
  'docker-compose.yml',
  '.gitignore',
  'env.example'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
  } else {
    allFilesExist = false;
  }
});

try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  const requiredDeps = ['express', 'ethers', 'cors', 'helmet', 'morgan', 'dotenv'];
  const requiredDevDeps = ['jest', 'supertest', 'nodemon'];
  
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
    } else {
      allFilesExist = false;
    }
  });
  
  requiredDevDeps.forEach(dep => {
    if (packageJson.devDependencies && packageJson.devDependencies[dep]) {
    } else {
      allFilesExist = false;
    }
  });
  
  const requiredScripts = ['start', 'dev', 'test'];
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
    } else {
      allFilesExist = false;
    }
  });
  
} catch (error) {
  allFilesExist = false;
}

const requiredDirs = [
  'src',
  'src/controllers',
  'src/middleware',
  'src/routes',
  'src/services',
  'src/utils',
  'src/config',
  'tests',
  'tests/services',
  'tests/integration'
];

requiredDirs.forEach(dir => {
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
  } else {
    allFilesExist = false;
  }
});

if (allFilesExist) {
} else {
  process.exit(1);
} 