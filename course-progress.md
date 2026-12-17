# TypeScript Course Progress

## Environment
- OS: Linux Mint
- Editor: VS Code 1.150.0
- Node.js: v24.19.0
- npm: 12.2.1
- TypeScript: 7.0.2 (local project installation)
- Project: `typescript-course`
- Compiler configuration: `src/` → `dist/`
- Git repository: `lanceshaw25/typescript-course`

## Completed Lessons

### Lesson 1 — Introduction and Setup
- TypeScript and its relationship to JavaScript.
- Compilation versus runtime execution.
- Node.js runs generated JavaScript.
- npm and TypeScript project setup.
- `tsconfig.json`, `src/`, and `dist/`.
- `.gitignore`.
- Created and compiled an `add()` function.
- Tested an invalid string argument and observed JavaScript runtime concatenation (`510`).
- Learned that TypeScript can emit JavaScript despite compilation errors by default.

### Lesson 2 — Variables and Basic Types
- `let` and `const`.
- `number`, `string`, and `boolean`.
- Reassignment versus constant bindings.
- Mutable object properties on a `const` reference.
- Correctly compared TypeScript `const` with Java's `final` reference.

### Lesson 3 — Type Inference vs. Explicit Type Annotations
- Inferred types from initial values.
- Primitive type inference with `let`.
- Literal types with primitive `const` declarations.
- Type inference versus dynamic typing.
- Mutable object properties versus constant references.
- Semicolons are optional, but this course uses them consistently.
- Created `src/inference.ts`.
- Ran `npx tsc` and received the expected errors for invalid assignments.
- Correctly explained why object properties can change while a `const` reference cannot be reassigned.

### Lesson 4 — Functions, Parameters, and Return Types
- Function declarations and parameter type annotations.
- Explicit return types and inferred return types.
- Compile-time checking of function arguments and return values.
- Created `calculateArea(width, height)`.
- Successfully compiled and ran the function.
- Removed the explicit return type and confirmed TypeScript inferred `number`.
- Changed the return expression to string concatenation and confirmed TypeScript inferred `string`.
- Correctly understood that inference changes with the returned expression.

### Lesson 5 — Arrays and Tuples
- Typed arrays (`number[]`).
- Array indexing and `.length`.
- Adding elements with `push()`.
- Compile-time checking of array element types.
- Tuple declarations (`[string, number]`).
- Position-specific tuple types.
- Union arrays (`(string | number)[]`).

Exercise:
- Created `src/arrays.ts`.
- Successfully added and modified numeric array elements.
- Correctly identified the error when attempting to add a string to a number array.
- Created and modified a name/age tuple.
- Correctly identified the invalid assignment to the tuple's name position.
- Explained the difference between tuples and union arrays.

Performance: Successfully completed exercises and demonstrated understanding.

## Next Lesson

### Lesson 6 — Objects, Interfaces, and Type Aliases

Planned topics:
- Object type annotations.
- Defining interfaces.
- Defining type aliases.
- Reusing object shapes.
- Comparing TypeScript interfaces with Java classes and interfaces.

## Learning Preferences
- Teach one lesson at a time.
- Use Java comparisons where helpful.
- Keep examples and exercises small.
- Prefer hints and incremental guidance over complete solutions.
- Don't rush ahead to React or large projects.
- Distinguish TypeScript compile-time behavior from JavaScript runtime behavior.