import LocalStorageDemo from "./demos/LocalStorageDemo";
import DebounceDemo from "./demos/DebounceDemo";
import FetchDemo from "./demos/FetchDemo";
import WindowSizeDemo from "./demos/WindowSizeDemo";
import ToggleDemo from "./demos/ToggleDemo";
import FormDemo from "./demos/FormDemo";
import PreviousDemo from "./demos/PreviousDemo";
import OutsideClickDemo from "./demos/OutsideClickDemo";

export default function App() {
  return (
    <main>
      <h1>Custom hooks workbench</h1>
      <p className="lead">
        Eight reusable hooks from <code>src/hooks</code>, each demonstrated in its own component
        with no shared state.
      </p>
      <div className="grid">
        <LocalStorageDemo />
        <DebounceDemo />
        <FetchDemo />
        <WindowSizeDemo />
        <ToggleDemo />
        <FormDemo />
        <PreviousDemo />
        <OutsideClickDemo />
      </div>
    </main>
  );
}
