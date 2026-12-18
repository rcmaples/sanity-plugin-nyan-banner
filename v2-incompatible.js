import { showIncompatiblePluginDialog } from "@sanity/incompatible-plugin"

export default showIncompatiblePluginDialog({
  name: "sanity-plugin-nyan-banner",
  versions: {
    v3: "1.0.0",
    v2: undefined,
  },
})
