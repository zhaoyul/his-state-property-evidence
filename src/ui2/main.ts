import { mountUI2 } from "./App";

export { runNormal, runMutant, runStyle, runBooking, runBusinessFlow } from "./runner";

mountUI2(document.getElementById("app") as HTMLElement);
