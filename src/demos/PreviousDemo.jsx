import { useState } from "react";
import Card from "./Card";
import { usePrevious } from "../hooks";

export default function PreviousDemo() {
  const [n, setN] = useState(0);
  const prev = usePrevious(n);
  return (
    <Card title="Counter with history" hook="usePrevious">
      <p>Current: <b>{n}</b> &nbsp; Previous: <b>{prev ?? "none yet"}</b></p>
      <div className="row">
        <button onClick={() => setN((x) => x - 1)}>−1</button>
        <button onClick={() => setN((x) => x + 1)}>+1</button>
        <button className="ghost" onClick={() => setN(Math.floor(Math.random() * 100))}>Random</button>
      </div>
      {prev !== undefined && prev !== n && <p className="muted">{n > prev ? "Went up" : "Went down"} by {Math.abs(n - prev)}.</p>}
    </Card>
  );
}
