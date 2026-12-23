/**
 * Exercise definitions and their server-side tests.
 *
 * Tests receive the real execution result produced by `executeJava()`:
 *   { ok, compiled, stage, output, stderr, exitCode, className, ... }
 * and run on the backend so a learner cannot pass by faking the console output.
 */

const exercises = {
  "hello-world": {
    id: "hello-world",
    title: "Hello World",
    tests: [
      {
        id: "runs",
        name: "Program compiles and runs without errors",
        detail: "Fix the compilation or runtime errors shown in the console.",
        run: ({ compiled, ok }) => compiled === true && ok === true,
      },
      {
        id: "greeting",
        name: "Prints a greeting in the format: Hello, Name!",
        detail: 'Expected one line like: Hello, Ellie!',
        run: ({ compiled, ok, output }) => {
          if (!compiled || !ok) return false;
          return output
            .split(/\r?\n/)
            .some((line) => /^Hello, .+!$/.test(line.trim()));
        },
      },
    ],
  },
};

export function getExercise(exerciseId) {
  return exercises[exerciseId] ?? null;
}

export function evaluateExercise(exerciseId, execution) {
  const exercise = getExercise(exerciseId);
  if (!exercise) return null;

  return exercise.tests.map((test) => {
    const passed = Boolean(test.run(execution));
    return {
      id: test.id,
      name: test.name,
      passed,
      ...(passed ? {} : { detail: test.detail }),
    };
  });
}
