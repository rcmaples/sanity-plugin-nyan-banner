# sanity-plugin-nyan-banner

> This is a **Sanity Studio v7** plugin. For Sanity Studio v4, v5, or v6, install `sanity-plugin-nyan-banner@legacy`.

[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-nyan-banner/badge.svg)](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-nyan-banner)

Add some whimsy to your day

![nyanNavBar](https://raw.githubusercontent.com/rcmaples/sanity-plugin-nyan-banner/refs/heads/main/assets/nyanNavBar.gif)

## Installation

```sh
npm install sanity-plugin-nyan-banner
```

For Sanity Studio v4, v5, or v6:

```sh
npm install sanity-plugin-nyan-banner@legacy
```

## Usage

Add it as a plugin in `sanity.config.ts` (or .js):

```ts
import { defineConfig } from "sanity"
import { nyanBannerPlugin } from "sanity-plugin-nyan-banner"

export default defineConfig({
  //...
  plugins: [..., nyanBannerPlugin()],
})
```

## Credits

Thanks to [@stipsan](https://github.com/stipsan) (Cody Olsen) for
[PR #1](https://github.com/rcmaples/sanity-plugin-nyan-banner/pull/1), which
tested the plugin in fresh Studio v6/v7 projects and contributed the Studio v2
stub removal and `sideEffects: false` build config.

## License

[MIT](LICENSE) © RC Maples

## Develop & test

This plugin uses [@sanity/plugin-kit](https://github.com/sanity-io/plugin-kit)
with default configuration for build & watch scripts.

See [Testing a plugin in Sanity Studio](https://github.com/sanity-io/plugin-kit#testing-a-plugin-in-sanity-studio)
on how to run this plugin with hotreload in the studio.
