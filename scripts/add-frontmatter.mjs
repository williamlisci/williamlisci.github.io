/**
 * Script: add-frontmatter.mjs
 * Mục đích: Quét toàn bộ src/posts/*.md, tự động thêm title nếu chưa có
 * (suy từ tên file, đổi dấu gạch ngang thành khoảng trắng và bỏ dấu).
 * Nếu file chưa có frontmatter, script cũng thêm created_at + updated_at.
 *
 * File nào đã có title sẽ được bỏ qua, không đụng vào.
 *
 * Cách chạy:
 *   pnpm add gray-matter fast-glob -D
 *   node scripts/add-frontmatter.mjs
 *
 * Chạy thử trước (không ghi file, chỉ xem log) bằng cờ --dry-run:
 *   node scripts/add-frontmatter.mjs --dry-run
 */

import fg from "fast-glob";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";

const isDryRun = process.argv.includes("--dry-run");

// Chuyển "dau-Hieu-Tri-Tue-Thien-Tai" -> "dau hieu tri tue thien tai"
function slugToTitle(slug) {
	return slug
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/đ/g, "d")
		.replace(/Đ/g, "D")
		.replace(/-/g, " ")
		.replace(/\s+/g, " ")
		.trim()
		.toLowerCase();
}

// Ngày hiện tại dạng YYYY-MM-DD
function todayISO() {
	return new Date().toISOString().slice(0, 10);
}

async function run() {
	const files = await fg("src/posts/*.md");

	if (files.length === 0) {
		console.log("Không tìm thấy file .md nào trong src/posts. Kiểm tra lại đường dẫn chạy script (phải chạy ở thư mục gốc project).");
		return;
	}

	let updated = 0;
	let skipped = 0;

	for (const filePath of files) {
		const raw = fs.readFileSync(filePath, "utf-8");
		const parsed = matter(raw);
		const slug = path.basename(filePath).replace(/(?:\.md)+$/i, "");

		const hasTitle = typeof parsed.data.title === "string" && parsed.data.title.trim().length > 0;
		if (hasTitle) {
			skipped++;
			continue;
		}

		const newFrontmatter = { ...parsed.data, title: slugToTitle(slug) };
		if (Object.keys(parsed.data).length === 0) {
			newFrontmatter.created_at = todayISO();
			newFrontmatter.updated_at = todayISO();
		}

		// gray-matter.stringify ghép frontmatter mới + nội dung cũ
		const newFileContent = matter.stringify(parsed.content.trimStart(), newFrontmatter);

		if (isDryRun) {
			console.log(`[DRY-RUN] Sẽ cập nhật: ${filePath}`);
		} else {
			fs.writeFileSync(filePath, newFileContent, "utf-8");
			console.log(`Đã cập nhật: ${filePath}`);
		}

		updated++;
	}

	console.log("\n----- Tổng kết -----");
	console.log(`Tổng số file quét: ${files.length}`);
	console.log(`Đã thêm frontmatter: ${updated}`);
	console.log(`Bỏ qua (đã có title): ${skipped}`);
	if (isDryRun) {
		console.log("\n(Đây là chế độ --dry-run, CHƯA có file nào thực sự bị ghi đè.)");
		console.log("Chạy lại không kèm --dry-run để áp dụng thật.");
	}
}

run();