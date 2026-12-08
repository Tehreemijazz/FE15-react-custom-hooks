import Card from "./Card";
import { useLocalStorage } from "../hooks";

export default function LocalStorageDemo() {
  const [name, setName, clear] = useLocalStorage("demo:name", "");
  const [count, setCount] = useLocalStorage("demo:count", 0);
  return (
    <Card title="Saved preferences" hook="useLocalStorage">
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      <p>Hello, {name || "stranger"}. Reload the page or open another tab: the value stays.</p>
      <div className="row">
        <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>
        <button className="ghost" onClick={() => { clear(); setCount(0); }}>Clear storage</button>
      </div>
    </Card>
  );
}
