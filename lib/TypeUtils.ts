import { callFunctionByReference } from "../internals/Interpreter";
import {FeverVar} from "../middleware/Types.ts";

export function morphTypes(value, toType, ctx) {
  let intermediateValue = value;
  const typePath = ctx.pathBetween(value.type, toType.value);
  for (let i = 0; i < typePath.length - 1; i++) {
    const transformation = ctx.morphisms[typePath[i]][typePath[i + 1]];
    intermediateValue = callFunctionByReference(
      transformation,
      [intermediateValue],
      ctx,
      "morph_transform",
    );
  }
  return intermediateValue;
}

//Could definitely tune performance!
export function charListToJsString (v) {
  let concatenated = "";
  for (let i = 0; i < v.value.length; i++) {
    concatenated += v.value[i].value;
  }
  return concatenated;
}

export function variableNamesFromSignature(signature: FeverVar) {
  // A Signature is a list of Patterns.
  // A Pattern is a tuple of (Condition, Type), get the Condition.
  // A Condition is a tuple of (Name, Expression, Weight).
  return signature.value
      .map(v => v.value[0].value[0].value);
}
