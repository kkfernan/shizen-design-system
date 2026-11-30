import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DocArticle } from "@/components/docs/doc-article"
import { foundations } from "@/lib/docs"

export const dynamicParams = false

export function generateStaticParams() {
  return foundations.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = foundations.find((p) => p.slug === slug)
  return page ? { title: page.title, description: page.description } : {}
}

export default async function FoundationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = foundations.find((p) => p.slug === slug)
  if (!page) notFound()
  return <DocArticle page={page} />
}
