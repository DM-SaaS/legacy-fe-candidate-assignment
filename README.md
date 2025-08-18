# Web3 Message Signer & Verifier
React + Dynamic.xyz Headless Implementation (Frontend) | Node.js + Express (Backend)

[Demo Video](https://www.loom.com/share/afb581069a5c47e6bc3a52a0257d446a?sid=12450b65-2f30-4dee-a9d9-fb761428d88c)

[Human Protocl](https://github.com/humanprotocol/human-protocol)

## Prerequisites
Node.js >= 22

pnpm >= 10.14.0

## 🌐 Backend (Node.js + Express + Typescript)

### How to run local environment
```
pnpm install
pnpm run dev
```

### Future Improvements
- More robust file structure.

    For now, it's very simple router + service folder structure, but for most common backend system, it's using router + controller + model + service structure.
- More unit tests.

    Ideally, the code coverage of unit test should be more than 75%.

## 🧩 Frontend (React 18+)
### How to run local environment
1. Copy `.env.sample`, and paste to `.env`.
2. Install dependencies
```
pnpm install
```
3. Run development server
```
pnpm run dev
```
4. Run tests
```
pnpm run test
```

### Known issues
- Login not working properly when MFA is enabled.
- Creating an embedded wallet after login takes longer than expected in some cases.

### Future Improvements.
- Fix the known issues.
- Setup eslint + prettier for better code formatting.
- Write down more unit tests to increase code coverage percentage.
- Use react-query for API calls.
- Better UI for MFA device setup.
