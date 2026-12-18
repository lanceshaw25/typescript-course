# TypeScript Course Progress

**Student background:** Experienced Java backend developer learning TypeScript and Node.js fundamentals.

**Environment:**
- Linux Mint
- VS Code
- Node.js v24.19.0
- npm 12.2.1
- TypeScript 7.0.2
- Project: `typescript-course`
- Compilation: `npx tsc`
- Execution: `node dist/<filename>.js`

## Completed Lessons

### Lesson 1 — Introduction and Setup
- TypeScript is a superset of JavaScript.
- TypeScript compiles to JavaScript; Node.js executes JavaScript.
- Set up npm, TypeScript, `tsconfig.json`, `src/`, and `dist/`.
- Observed that TypeScript can emit JavaScript even when type errors exist.

### Lesson 2 — Variables and Basic Types
- `let` and `const`.
- Basic types: `number`, `string`, and `boolean`.
- Difference between reassigning a variable and modifying an object's properties.
- Compared `const` with Java's `final`.

### Lesson 3 — Type Inference vs. Explicit Annotations
- TypeScript infers types from initial values.
- Explicit annotations are useful when inference isn't sufficient or when documenting intent.
- Understood that TypeScript remains statically checked even when types are inferred.

### Lesson 4 — Functions, Parameters, and Return Types
- Parameter types and return types.
- TypeScript can infer function return types.
- Observed how changing a function's return expression changes its inferred return type.
- Distinguished compile-time errors from JavaScript runtime behavior.

### Lesson 5 — Arrays and Tuples
- Typed arrays using `number[]`.
- Array operations such as `push()` and `.length`.
- Tuples use fixed positions with specific types, such as `[string, number]`.
- Compared tuples with arrays that allow multiple types.

### Lesson 6 — Objects, Interfaces, and Type Aliases
- Inline object types describe an object's expected properties.
- Interfaces provide reusable object contracts.
- Type aliases can also describe object shapes.
- Interfaces reduce repetition and improve consistency.
- TypeScript interfaces and type annotations disappear during compilation.
- JavaScript objects and their properties remain at runtime.
- Successfully created and compiled a `Product` interface example.

## Current Progress

**6 of 36 lessons completed (16.7%).**

## Next Lesson

**Lesson 7 — Optional Properties and Union Types**

Topics:
- Optional properties (`?`)
- Union types (`string | number`)
- Handling values that can have more than one type
- Initial introduction to narrowing types
