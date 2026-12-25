"use client";

import { RiRssFill, RiSearchLine } from "@remixicon/react";
import Link from "next/link";
import { parseAsString, useQueryState } from "nuqs";
import { type ReactNode, useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { postMetadataType } from "@/lib/source";
import { cn } from "@/lib/utils";

export function BlogList({ posts }: { posts: postMetadataType[] }) {
  const [searchQuery, setSearchQuery] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ clearOnDefault: true })
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = useMemo(() => {
    if (!normalizedQuery) {
      return posts;
    }

    return posts.filter((post) => {
      const haystack = [post.title, post.description ?? "", post.author.name]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, posts]);

  let gridContent: ReactNode;
  if (posts.length === 0) {
    gridContent = (
      <div className="py-32 text-center">
        <p className="font-medium text-lg text-neutral-500 dark:text-neutral-400">
          아직 게시글이 없습니다.
        </p>
      </div>
    );
  } else if (filteredPosts.length === 0) {
    gridContent = (
      <div className="rounded-lg border border-neutral-200 py-24 text-center dark:border-neutral-800">
        <p className="font-medium text-base text-neutral-700 dark:text-neutral-300">
          &ldquo;{searchQuery.trim()}&rdquo;에 대한 검색 결과가 없습니다.
        </p>
        <button
          className="mt-4 inline-flex h-8 items-center rounded-full border border-neutral-300 bg-white px-4 font-medium text-neutral-700 text-xs transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
          onClick={() => {
            setSearchQuery("");
          }}
          type="button"
        >
          검색어 초기화
        </button>
      </div>
    );
  } else {
    gridContent = (
      <div className="grid grid-cols-1 overflow-hidden border border-neutral-200 md:grid-cols-2 lg:grid-cols-3 dark:border-neutral-800">
        {filteredPosts.map((post: postMetadataType, index: number) => {
          const isLastColumn = index % 3 === 2;

          return (
            <div
              className={cn(
                "border-neutral-200 dark:border-neutral-800",
                isLastColumn ? "" : "lg:border-r"
              )}
              key={post.url}
            >
              <Link className="group block" href={post.url}>
                <article className="p-8">
                  {/* Date */}
                  <time
                    className="mb-3 block text-neutral-500 text-sm dark:text-neutral-400"
                    dateTime={new Date(post.date).toISOString()}
                  >
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </time>

                  {/* Title */}
                  <h2 className="mb-3 font-semibold text-neutral-900 text-xl leading-tight dark:text-neutral-100">
                    {post.title}
                  </h2>

                  {/* Description */}
                  {post.description ? (
                    <p className="mb-4 line-clamp-3 text-neutral-600 text-sm leading-relaxed dark:text-neutral-400">
                      {post.description}
                    </p>
                  ) : null}

                  {/* Author */}
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        alt={post.author.name}
                        src={post.author.avatarUrl}
                      />
                      <AvatarFallback className="bg-neutral-200 text-neutral-700 text-xs dark:bg-neutral-800 dark:text-neutral-200">
                        {post.author.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-neutral-500 text-sm dark:text-neutral-400">
                      {post.author.name}
                    </span>
                  </div>
                </article>
              </Link>
            </div>
          );
        })}

        {/* Fill empty cells to maintain grid structure */}
        {Array.from({ length: (3 - (filteredPosts.length % 3)) % 3 }).map(
          (_, index) => {
            const cellIndex = filteredPosts.length + index;
            const isLastColumn = cellIndex % 3 === 2;

            return (
              <div
                className={cn(
                  "border-neutral-200 dark:border-neutral-800",
                  isLastColumn ? "" : "lg:border-r"
                )}
                key={`empty-${cellIndex}`}
              >
                <div className="min-h-[200px] p-8" />
              </div>
            );
          }
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Search Bar - Top Right */}
        <div className="mb-8 flex justify-end">
          <div className="flex items-center gap-2">
            <div className="relative">
              <RiSearchLine
                aria-hidden="true"
                className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400"
              />
              <input
                aria-label="Search posts"
                className="h-8 rounded-full border border-neutral-300 bg-white pr-3 pl-9 text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500"
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                }}
                placeholder="Search posts"
                style={{ width: "164px" }}
                type="search"
                value={searchQuery}
              />
            </div>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    aria-label="RSS feed coming soon"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 bg-white transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
                    type="button"
                  >
                    <RiRssFill className="h-4 w-4 text-neutral-600 dark:text-neutral-300" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>soon...</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Blog Grid */}
        {gridContent}
      </div>
    </div>
  );
}
