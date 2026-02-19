"use client";

import { useState } from "react";
import { calculateSystem } from "@/lib/calculate";
import Results from "./Results";

export default function CalculatorForm() {
  const [results, setResults] = useState<any>(null);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      length: Number(form.length.value),
      width: Number(form.width.value),
      unit: form.unit.value,
      slope: form.slope.value,
      tankPrice: Number(form.tankPrice.value),
      prices: {
        dripRoll: Number(form.dripRoll.value),
        hdpe40: Number(form.hdpe40.value),
        hdpe16: Number(form.hdpe16.value),
        rubber: Number(form.rubber.value),
        starter: Number(form.starter.value),
        valve: Number(form.valve.value),
        endCap: Number(form.endCap.value),
        peg: Number(form.peg.value),
      },
    };

    const calculated = calculateSystem(data);
    setResults(calculated);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input name="length" placeholder="Length" required className="input" />
        <input name="width" placeholder="Width" required className="input" />

        <select name="unit" className="input">
          <option value="metres">Metres</option>
          <option value="feet">Feet</option>
        </select>

        <select name="slope" className="input">
          <option value="length">Slope at Length</option>
          <option value="width">Slope at Width</option>
        </select>

        <input name="tankPrice" placeholder="Tank Price" className="input" />

        <input name="dripRoll" placeholder="Drip Roll Price" className="input" />
        <input name="hdpe40" placeholder="40mm HDPE Price/m" className="input" />
        <input name="hdpe16" placeholder="16mm HDPE Price/m" className="input" />
        <input name="rubber" placeholder="Rubber Price" className="input" />
        <input name="starter" placeholder="Starter Price" className="input" />
        <input name="valve" placeholder="Valve Price" className="input" />
        <input name="endCap" placeholder="End Cap Price" className="input" />
        <input name="peg" placeholder="Peg Price" className="input" />

        <button
          type="submit"
          className="col-span-2 bg-green-600 text-white py-3 rounded-xl"
        >
          Calculate
        </button>
      </form>

      {results && <Results data={results} />}
    </>
  );
}
