// The person's own mark that keeps a session out of the coding rail (`pi.coding.hidden`). Public in the plugin's contract,
// so a plugin can set it through `MyMarks` on a session it made, and one can offer Hide, list the hidden sessions and
// leave them out of the tree (`CodingRailActions`, `CodingRailSections`, `CodingRailExclusions`). The rail itself only
// keeps a hidden session out of Pinned (`pins.ts`).

import { bool } from "@earendil-works/pi-roam/v1";
import { codingPlugin } from "./plugin.ts";

/** Whether the person hid a session from the rail; the fallback `false` is stored as no mark. */
export const Hidden = codingPlugin.mark("hidden", bool(), false);
