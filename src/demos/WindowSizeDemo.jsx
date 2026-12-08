import Card from "./Card";
import { useWindowSize } from "../hooks";

export default function WindowSizeDemo() {
  const { width, height } = useWindowSize();
  const layout = width < 600 ? "mobile" : width < 1024 ? "tablet" : "desktop";
  return (
    <Card title="Viewport tracker" hook="useWindowSize">
      <p><b>{width}</b> × <b>{height}</b> px</p>
      <p>Layout: <b>{layout}</b>. Resize the window to see it update.</p>
    </Card>
  );
}
