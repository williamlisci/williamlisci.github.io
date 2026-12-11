import type React from "react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import postsIndex from "../posts-index.json";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import SiteIntro from "./SiteIntro";
import FeaturedPosts from "./FeaturedPosts";
import ContributionGraph from "./ContributionGraph";
import {
  FEATURED_POST_SLUGS,
  MAX_FEATURED_POSTS,
} from "../featured-posts";

interface Post {
  slug: string;
  title: string;
  created_at: string | null;
  updated_at: string | null;
}

const posts = postsIndex as Post[];
const POSTS_PER_PAGE = 20;
const featuredPosts = FEATURED_POST_SLUGS.slice(0, MAX_FEATURED_POSTS)
  .map((slug) => posts.find((post) => post.slug === slug))
  .filter((post): post is Post => post !== undefined);

const PostList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useDocumentMeta({
    title: "Blog — William Li",
    description: `Danh sách ${posts.length} bài viết của William Li.`,
    lang: "vi",
  });

  // Chỉ tính lại khi searchQuery đổi, không phải mỗi lần render
  // (vd: khi bấm chuyển trang thì không cần filter lại toàn bộ list)
  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesQuery = !query || post.title.toLowerCase().includes(query);
      return matchesQuery && (!selectedDate || post.created_at === selectedDate);
    });
  }, [searchQuery, selectedDate]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(
    () =>
      filteredPosts.slice(
        (safePage - 1) * POSTS_PER_PAGE,
        safePage * POSTS_PER_PAGE,
      ),
    [filteredPosts, safePage],
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <SiteIntro
          totalPosts={posts.length}
          latestUpdatedAt={posts[0]?.updated_at ?? posts[0]?.created_at ?? null}
        />

        <FeaturedPosts posts={featuredPosts} />

        <ContributionGraph
          posts={posts}
          selectedDate={selectedDate}
          onSelectDate={(date) => {
            setSelectedDate(date);
            setCurrentPage(1);
          }}
        />

        <div className="mb-2">
          <label htmlFor="post-search" className="sr-only">
            Tìm kiếm bài viết theo tiêu đề
          </label>
          <div className="relative">
            <input
              id="post-search"
              type="text"
              placeholder="nhập để tìm kiếm nhanh"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-4 text-lg mb-6 focus:outline-none focus:border-cyan-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Xóa tìm kiếm"
                className="absolute right-4 top-4 text-gray-400 hover:text-white"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {paginatedPosts.length === 0 ? (
          <p className="text-gray-400 text-center py-12">
            Không tìm thấy bài viết nào phù hợp với bộ lọc hiện tại.
          </p>
        ) : (
          <ul className="space-y-4">
            {paginatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/blog/posts/${post.slug}`}
                  className="block p-6 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-2xl transition-all hover:border-cyan-500 group"
                >
                  <span className="text-xl group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </span>
                  {(post.updated_at || post.created_at) && (
                    <span className="block text-sm text-gray-500 mt-1">
                      {post.updated_at || post.created_at}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Điều hướng trang"
            className="flex items-center justify-center gap-2 mt-10"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              aria-label="Trang trước"
              className="px-4 py-2 rounded-lg border border-zinc-700 disabled:opacity-30"
            >
              ←
            </button>
            <span className="text-gray-400 px-2">
              Trang {safePage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              aria-label="Trang sau"
              className="px-4 py-2 rounded-lg border border-zinc-700 disabled:opacity-30"
            >
              →
            </button>
          </nav>
        )}
      </div>
    </div>
  );
};

export default PostList;
