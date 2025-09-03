# PBA dApps assignment instructions

This assignment requires you to build a dApp focusing on a specific topic: **Staking**. To familiarize yourself with the fundamentals, we recommend reading the [Polkadot Wiki page on Staking](https://wiki.polkadot.network/docs/learn-staking).

Staking as a concept is large, so the assignment focuses specifically on **validator rewards**, with add-ons that allow you to focus on specific areas. The base project, if properly done, is enough to pass the assignment, and each add-on will earn extra points. Graders will value **quality over quantity**.

Your solution must be implemented in TypeScript and **use the new JSON-RPC Spec**. We strongly recommend using `polkadot-api` to interact with the blockchain.

Graders will evaluate the interaction with the chain, and how the data is being processed and managed. Graders won't evaluate the UI design. It can be a webapp developed in any framework of your choice (React, Svelte, Vue, …), using any library of your choice (`material-ui`, `shadcn-ui`, etc.), or it can be be any other type of UI.

## Challenge Description: Validator Reward Analyzer

### Problem Statement

As a nominator, I have to select up to 16 validators I will nominate. My staking rewards (in DOT) depend on the performance of these validators.

I want to:

- Identify which validators have received the most rewards to optimize my staking strategy.
- Compare validator performance over time, as rewards vary by era.

### Part 1. Base requirement.

Build a tool that helps compare validators based on their reward APY by era.
The APY is defined as the annual rate of return for every DOT staked. It is measured in percentage.

- Displays the current validator set, ordered by performance.
- Provides a way to view historical performance across past eras (using only information available onchain).

Note that the APY of a validator is computed using different storage entries and constants. All data required is available onchain.

## Grading Criteria

Your implementation will be reviewed based on code quality and implementation details. Graders will value **quality over quantity**.

- **Implementation**
  - Correctness and accuracy of implementation
  - Evidence of using various techniques used in class
  - As close to production ready as possible
  - Integrate it with a working node
- **Code Quality**
  - Use of best practices and efficient code
  - Well documented, with considerations and compromises noted
- **Bonus Points**
  - Value functionality over beauty
  - Abstract the chain business logic into a SDK-like library
  - Basic tests
  - Integrate with a mocked chain using [chopsticks](https://github.com/AcalaNetwork/chopsticks)

### Review Process

Here is an overview of how graders will assess your project.

#### 1. README

Graders will start by reviewing your updated [README.md](./README.md) that should describe at a minimum:

- Important details, background, and considerations you researched
- The add-ons you have decided to implement
- Any compromises you made, and things you would improve if you had time
- How to run the project

Graders should have no issue in running and testing this project, and be able to understand what to expect to see before reviewing any of your code.

_Optionally:_

- Embedded diagrams
- Architectural considerations of your project
- Video demo of operation and/or walkthrough of source code

#### 2. Code

- Graders will review your code to assess how well you implemented the assignment requirements and how these align with the considerations outlined in your `README.md`.
- Graders will check for adherence to best practices, ensuring that the code is readable, well-structured, and properly documented.

It should go without saying, but graders will also make sure that the code written is your own, and if graders ask, you should be able to explain to them how things are working, and why you chose to implement things in the way you did.

#### 3. Bonus Points

Make your project as close to "production ready" as possible, for example optimizing bundle-sizes, make it scalable in case new features were to be added in a future, etc.

Consider breaking your project into multiple modular parts which work together and are more reusable. Graders will also value positively abstracting the business logic into an SDK, along with its API design considerations.

If you do not have time to actually program all of your ambitions, spend the time to describe what you would like to do, and how you would have done it.
