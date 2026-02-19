export default function Results({ data }: any) {
  return (
    <div className="mt-8 bg-gray-100 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Results</h2>

      <p>Number of Lines: {data.numberOfLines}</p>
      <p>Total Drip Tape (m): {data.totalDripTape.toFixed(2)}</p>
      <p>Drip Rolls Needed: {data.dripRolls}</p>
      <p>Rubbers: {data.rubbers}</p>
      <p>Starter Connectors: {data.starters}</p>
      <p>Valves: {data.valves}</p>
      <p>End Caps: {data.endCaps}</p>
      <p>Pegs: {data.pegs}</p>

      <hr className="my-4" />

      <p>Total Materials: {data.totalMaterials.toFixed(2)}</p>
      <p>Labour (20%): {data.labour.toFixed(2)}</p>
      <p className="text-xl font-bold text-green-700">
        Grand Total: {data.grandTotal.toFixed(2)}
      </p>
    </div>
  );
}
