import sanityPluginKitOxlint from "@sanity/plugin-kit/oxlint"
import { defineConfig } from "oxlint"

export default defineConfig({
  extends: [sanityPluginKitOxlint],
  ignorePatterns: [...(sanityPluginKitOxlint.ignorePatterns ?? [])],
  rules: {
    "plugin-kit/studio-v7-exports": "error",
  },
})
