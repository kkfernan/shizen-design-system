import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DocArticle } from "@/components/docs/doc-article"
import { components } from "@/lib/docs"

export const dynamicParams = false

export function generateStaticParams() {
  return components.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = components.find((p) => p.slug === slug)
  return page ? { title: page.title, description: page.description } : {}
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = components.find((p) => p.slug === slug)
  if (!page) notFound()
  return <DocArticle page={page} />
}
