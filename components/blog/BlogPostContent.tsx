import React from "react";

interface BlogPostContentProps {
  content: string;
}

export default function BlogPostContent({ content }: BlogPostContentProps) {
  if (!content) return null;

  const processedHtml = content
    .replace(/\bclassName=/g, 'class=')
    .replace(
      /(<table[\s\S]*?<\/table>)/gi,
      '<div class="table-wrapper">$1</div>'
    );

  return (
    <div
      className="blog-content leading-relaxed"
      dangerouslySetInnerHTML={{ __html: processedHtml }}
    />
  );
}
