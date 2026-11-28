import { mountUI } from "./App";
import { runUI } from "./ui-property-runner";

export { runUI };

mountUI(document.getElementById("app") as HTMLElement);
