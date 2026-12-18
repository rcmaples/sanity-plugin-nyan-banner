import { Stack } from "@sanity/ui"
import { NavbarProps } from "sanity"

import { NyanCat } from "./NyanCat"

export default function NyanNavbar(props: NavbarProps) {
  return (
    <Stack>
      {props.renderDefault(props)} {/* Render the default navbar */}
      <NyanCat />
    </Stack>
  )
}
