"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ReccusriedFunction = (input) => {
    if (input === 0 || input === 1) {
        return 1;
    }
    else {
        return input * ReccusriedFunction(input - 1);
    }
};
console.log("The Results for the factorial", ReccusriedFunction(5));
//# sourceMappingURL=index.js.map