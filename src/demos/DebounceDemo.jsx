import { useState } from "react";
import Card from "./Card";
import { useDebounce } from "../hooks";

export default function DebounceDemo() {
  const [text, setText] = useState("");
  const debounced = useDebounce(text, 600);
  return (
    <Card title="Debounced search box" hook="useDebounce">
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type quickly…" />
      <p>Live value: <b>{text || "–"}</b></p>
      <p>Debounced (600 ms): <b>{debounced || "–"}</b></p>
    </Card>
  );
}
