import type React from "react";

interface SiteIntroProps {
  totalPosts: number;
  latestUpdatedAt: string | null;
}

// Tách riêng khối giới thiệu ra khỏi PostList để component list
// chỉ tập trung vào logic search/pagination, dễ đọc & test hơn.
const SiteIntro: React.FC<SiteIntroProps> = ({ totalPosts, latestUpdatedAt }) => {
  return (
    <div className="prose prose-invert max-w-none mb-12">
      <p className="text-lg text-gray-300 text-justify leading-relaxed">
        - Xin chào, tôi là Nghĩa. `Nghĩa` trong trọng tình, trọng nghĩa :)
        <br />- Đây là không gian kỹ thuật số nơi tôi lưu giữ và chia sẻ những
        suy ngẫm cá nhân, ý tưởng và trích dẫn thú vị. Các bài viết thường được
        ưu tiên viết theo nguyên tắc chắt lọc, cô đọng và trọng tâm.
        <br />- Hãy dám đi sau thế giới, và giành thế thượng phong từ phía sau.
        段永平.
        <br />- Nếu tôi nhìn xa hơn, đó là nhờ đứng trên vai những người khổng
        lồ. Isaac Newton.
        <br />- Read the latest science news:{" "}
        <a
          href="https://scitechdaily.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 underline transition-colors duration-200"
        >
          SciTechDaily.com
        </a>

        <br />- Tổng số bài đăng: {totalPosts} bài.
        {latestUpdatedAt && ` Cập nhật lần cuối: ${latestUpdatedAt}.`}
        <br />- Cố vấn khoa học: Gemini AI
      </p>
    </div>
  );
};

export default SiteIntro;
