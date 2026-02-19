
import { IRRIGATION_CONSTANTS } from "./constants";

export function calculateSystem(data: any) {
  let { length, width, unit, slope, tankPrice, prices } = data;

  if (unit === "feet") {
    length *= 0.3048;
    width *= 0.3048;
  }

  const { DRIP_LINE_SPACING, DRIP_TAPE_ROLL, PEG_SPACING, LABOUR_PERCENTAGE } =
    IRRIGATION_CONSTANTS;

  let numberOfLines, dripLineLength, mainLineLength;

  if (slope === "length") {
    numberOfLines = Math.floor(width / DRIP_LINE_SPACING);
    dripLineLength = length;
    mainLineLength = length;
  } else {
    numberOfLines = Math.floor(length / DRIP_LINE_SPACING);
    dripLineLength = width;
    mainLineLength = width;
  }

  const totalDripTape = numberOfLines * dripLineLength;
  const dripRolls = Math.ceil(totalDripTape / DRIP_TAPE_ROLL);

  const rubbers = numberOfLines;
  const starters = numberOfLines;
  const valves = numberOfLines;
  const endCaps = numberOfLines;
  const pegs = Math.ceil(totalDripTape / PEG_SPACING);

  const totalMaterials =
    tankPrice +
    dripRolls * prices.dripRoll +
    mainLineLength * prices.hdpe40 +
    totalDripTape * prices.hdpe16 +
    rubbers * prices.rubber +
    starters * prices.starter +
    valves * prices.valve +
    endCaps * prices.endCap +
    pegs * prices.peg;

  const labour = totalMaterials * LABOUR_PERCENTAGE;

  return {
    numberOfLines,
    totalDripTape,
    dripRolls,
    totalMaterials,
    labour,
    grandTotal: totalMaterials + labour,
  };
}
