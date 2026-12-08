import { useRef } from "react";
import Card from "./Card";
import { useOutsideClick, useToggle } from "../hooks";

export default function OutsideClickDemo() {
  const [open, toggle, setOpen] = useToggle(false);
  const ref = useRef(null);
  useOutsideClick(ref, () => setOpen(false), open);

  return (
    <Card title="Dropdown menu" hook="useOutsideClick">
      <div className="dropdown" ref={ref}>
        <button onClick={toggle} aria-expanded={open}>Account ▾</button>
        {open && (
          <ul role="menu">
            <li role="menuitem">Profile</li>
            <li role="menuitem">Settings</li>
            <li role="menuitem">Sign out</li>
          </ul>
        )}
      </div>
      <p className="muted">Click anywhere outside the menu to close it.</p>
    </Card>
  );
}
