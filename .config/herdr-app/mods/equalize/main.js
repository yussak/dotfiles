import { View, div } from "gpui-kit";
import {
  panes, spaces, run, closeOverlay, checking
} from "herdr";

export default class Equalize extends View {
  init(props, cx) {
    if (checking()) return;

    cx.timer.after(100, () => {
      const tab = spaces()
        .find(s => s.active)
        ?.tabs.find(t => t.active);

      const targets = panes().filter(p => p.tab === tab?.id);

      for (const p of targets) {
        run("layout.resize", {
          id: p.pane,
          weight: 1
        });
      }

      closeOverlay(props.overlay);
    });
  }

  render() {
    return div();
  }
}
