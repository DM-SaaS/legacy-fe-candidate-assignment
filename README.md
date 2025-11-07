# Take-Home Task: **Web3 Message Signer & Verifier**
React + Dynamic.xyz Headless Implementation (Frontend) | Node.js + Express (Backend)

## Prerequisites

- Install node on your machine(tested on MacOS Tahoe (26.0.1) running Node v20.19.3)
- Create your account on https://www.dynamic.xyz/
 - Make sure the Email authentication method is enabled on the account [Settings](https://app.dynamic.xyz/dashboard/log-in-user-profile)
 - You also need to configure your account automatically creates an embedded wallet on signup ([Embedded Wallets](https://app.dynamic.xyz/dashboard/embedded-wallets/dynamic))
 - Grab the environment information from the top-middle area of the logged in screen

## Installation

From the root of the repository, execute `npm i` .
Copy the file `frontend/.env.example` into your own `frontend/.env` and include your `https://www.dynamic.xyz/` environment ID there.
Make sure the ports `3001` and `5173` are available on your machine.

## Running

Run `npm run dev` and that will start both the backend and frontend for the application.

## Testing

Run `npm run test` and it will execute the entire suite of tests (backend and frontend).

## Trade-offs and areas to improve
- The verification method uses only the supported built-in capacities from `ethers.js` - a message will be considered valid as long as you have a valid signature value even if you are not sending the message that was signed; I'd like to make it safer, but it would require better verification capacities than ethers.js can offer
- Due to the ethers.js constraint, the code only only support Ethereum
- This code was not deployed to a production environment, so I would need to set one up in order to assess how easy or hard a production deployment would be.
- The codebase (frontend and backend) operates unified; that should be separated in a mono repo technology (e.g. [Rush](https://rushjs.io/]) for better longer-term dependency management
