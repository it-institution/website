import { Suspense } from "react";
import Container from "@/components/container";
import { blog, getPostsMetadata } from "@/lib/source";
import { BlogList } from "./list";

export default function Page() {
  const posts = getPostsMetadata(
    blog.getPages() as import("@/lib/source").BlogPost[]
  );

  return (
    <Container>
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <BlogList posts={posts} />
      </Suspense>
    </Container>
  );
}
