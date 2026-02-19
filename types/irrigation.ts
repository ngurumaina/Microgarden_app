export type IrrigationInput = {
  length: number;
  width: number;
  unit: "metres" | "feet";
  slope: "length" | "width";
  tankPrice: number;
  prices: {
    dripRoll: number;
    hdpe40: number;
    hdpe16: number;
    rubber: number;
    starter: number;
    valve: number;
    endCap: number;
    peg: number;
  };
};
