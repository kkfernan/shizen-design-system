import { permanentRedirect } from "next/navigation"

/** The old single-page component library now lives at /docs. */
export default function LegacyComponentsPage() {
  permanentRedirect("/docs")
}
