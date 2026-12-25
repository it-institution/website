import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import type { postMetadataType } from "@/lib/source";
import { BlogList } from "./list";

const NO_RESULTS_REGEX = /검색 결과가 없습니다/i;

const samplePosts: postMetadataType[] = [
  {
    author: {
      avatarUrl: "",
      githubUrl: "https://github.com/minpeter",
      name: "minpeter",
      nickname: "minpeter",
    },
    date: new Date("2026-03-14T00:00:00.000Z"),
    description:
      "실무 환경에서 GitHub PR 워크플로와 브랜치 보호 전략을 안정적으로 운영하는 방법을 정리했습니다.",
    draft: false,
    title: "GitHub 협업 가이드",
    url: "/blog/github-guide",
  },
  {
    author: {
      avatarUrl: "",
      githubUrl: "https://github.com/it-institution",
      name: "network-lead",
      nickname: "netlead",
    },
    date: new Date("2026-02-20T00:00:00.000Z"),
    description:
      "Cisco 스위치 VLAN 구성과 라우팅 기본 설정 체크리스트를 예제와 함께 다룹니다.",
    draft: false,
    title: "Cisco 네트워크 설정 기초",
    url: "/blog/cisco-config",
  },
  {
    author: {
      avatarUrl: "",
      githubUrl: "https://github.com/it-institution",
      name: "it-member",
      nickname: "itmember",
    },
    date: new Date("2026-01-12T00:00:00.000Z"),
    description:
      "Next.js App Router와 nuqs로 URL 쿼리 기반 검색 필터를 구현하는 패턴을 소개합니다.",
    draft: false,
    title: "URL 상태 동기화와 검색 필터",
    url: "/blog/url-search-state",
  },
];

const meta = {
  args: {
    posts: samplePosts,
  },
  component: BlogList,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "Blog/BlogList",
} satisfies Meta<typeof BlogList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const searchInput = canvas.getByPlaceholderText("Search posts");

    await expect(canvas.getByText("GitHub 협업 가이드")).toBeVisible();
    await userEvent.type(searchInput, "Cisco");
    await expect(canvas.getByText("Cisco 네트워크 설정 기초")).toBeVisible();
    await expect(
      canvas.queryByText("GitHub 협업 가이드")
    ).not.toBeInTheDocument();

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, "nonexistent-topic");
    await expect(canvas.getByText(NO_RESULTS_REGEX)).toBeVisible();

    const resetButton = canvas.getByRole("button", { name: "검색어 초기화" });
    await userEvent.click(resetButton);
    await expect(searchInput).toHaveValue("");
    await expect(canvas.getByText("GitHub 협업 가이드")).toBeVisible();
  },
};

export const Empty: Story = {
  args: {
    posts: [],
  },
};

export const Dark: Story = {
  globals: {
    backgrounds: { value: "dark" },
    theme: "dark",
  },
};

export const Loading: Story = {
  render: () => (
    <section
      aria-busy="true"
      aria-label="Loading blog posts"
      className="min-h-screen bg-white px-6 py-12 dark:bg-neutral-950"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex justify-end">
          <div className="h-8 w-44 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
        </div>
        <div className="grid grid-cols-1 border border-neutral-200 md:grid-cols-2 lg:grid-cols-3 dark:border-neutral-800">
          {["one", "two", "three"].map((key) => (
            <div
              className="space-y-3 border-neutral-200 border-b p-8 lg:border-r lg:border-b-0 dark:border-neutral-800"
              key={key}
            >
              <div className="h-3 w-16 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-6 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-4 w-full animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
            </div>
          ))}
        </div>
      </div>
    </section>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="min-h-screen bg-white px-6 py-16 dark:bg-neutral-950">
      <div
        className="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/60 dark:bg-red-950/30"
        role="alert"
      >
        <h2 className="font-semibold text-base text-red-900 dark:text-red-200">
          게시글 목록을 불러오지 못했습니다
        </h2>
        <p className="mt-2 text-red-700 text-sm dark:text-red-300">
          콘텐츠 인덱스를 읽는 중 일시적인 오류가 발생했습니다. 잠시 후 다시
          시도해 주세요.
        </p>
      </div>
    </div>
  ),
};
