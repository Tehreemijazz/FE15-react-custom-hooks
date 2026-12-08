import Card from "./Card";
import { useToggle } from "../hooks";

export default function ToggleDemo() {
  const [open, toggleOpen] = useToggle(false);
  const [dark, toggleDark, setDark] = useToggle(false);
  return (
    <Card title="Disclosure and theme switch" hook="useToggle">
      <div className="row">
        <button onClick={toggleOpen}>{open ? "Hide" : "Show"} details</button>
        <button className="ghost" onClick={toggleDark}>Preview: {dark ? "dark" : "light"}</button>
        <button className="ghost" onClick={() => setDark(false)}>Set light</button>
      </div>
      {open && <p>Each call to useToggle keeps its own independent state.</p>}
      <div className={`swatch ${dark ? "dark" : ""}`}>Preview area</div>
    </Card>
  );
}
