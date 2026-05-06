const ReccusriedFunction: (input: number) => number = (input: number) => {
  if (input === 0 || input === 1) {
    return 1;
  } else {
    return input * ReccusriedFunction(input - 1);
  }
};
console.log("The Results for the factorial", ReccusriedFunction(5));
