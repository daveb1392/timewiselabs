import type { ComponentProps } from "react";
import { isPublishedUrl } from "@/lib/publication";

/** Keep references readable without linking readers to an unreleased article. */
export function PublishedArticleLink({ href, children, ...props }: ComponentProps<"a">) {
  if (href && !isPublishedUrl(href)) return <span>{children}</span>;
  return <a href={href} {...props}>{children}</a>;
}
