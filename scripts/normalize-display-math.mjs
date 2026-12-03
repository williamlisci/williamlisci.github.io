import fs from "node:fs";
import fg from "fast-glob";

function normalizeDisplayMath(content) {
	const newline = content.includes("\r\n") ? "\r\n" : "\n";
	const lines = content.split(/\r?\n/);
	const normalized = [];
	let codeFence;
	let changed = false;
	let index = 0;

	while (index < lines.length) {
		const line = lines[index];
		const fenceMarker = line.match(/^ {0,3}(`{3,}|~{3,})/);

		if (codeFence) {
			normalized.push(line);
			if (
				fenceMarker &&
				fenceMarker[1][0] === codeFence.character &&
				fenceMarker[1].length >= codeFence.length &&
				/^ {0,3}(?:`{3,}|~{3,})[ \t]*$/.test(line)
			) {
				codeFence = undefined;
			}
			index++;
			continue;
		}

		if (fenceMarker) {
			codeFence = {
				character: fenceMarker[1][0],
				length: fenceMarker[1].length,
			};
			normalized.push(line);
			index++;
			continue;
		}

		const opening = line.match(/^([ \t]{0,3})\$\$(.*)$/);
		if (!opening) {
			normalized.push(line);
			index++;
			continue;
		}

		const indentation = opening[1];
		const mathLines = [];
		const sameLineClosing = opening[2].match(/^(.*?)\$\$[ \t]*$/);
		let closingIndex = sameLineClosing ? index : -1;

		if (sameLineClosing) {
			if (sameLineClosing[1].trim()) {
				mathLines.push(sameLineClosing[1].trim());
			}
		} else {
			if (opening[2].trim()) {
				mathLines.push(opening[2].trimStart());
			}

			for (let cursor = index + 1; cursor < lines.length; cursor++) {
				const closing = lines[cursor].match(/^(.*?)\$\$[ \t]*$/);
				if (closing) {
					if (closing[1].trim()) {
						mathLines.push(closing[1]);
					}
					closingIndex = cursor;
					break;
				}
				mathLines.push(lines[cursor]);
			}
		}

		if (closingIndex === -1) {
			normalized.push(line);
			index++;
			continue;
		}

		const normalizedMathLines = mathLines.map((mathLine) =>
			indentation && mathLine.trim()
				? `${indentation}${mathLine.trimStart()}`
				: mathLine,
		);
		const normalizedBlock = [
			`${indentation}$$`,
			...normalizedMathLines,
			`${indentation}$$`,
		];
		const originalBlock = lines.slice(index, closingIndex + 1);
		if (normalized.length && normalized[normalized.length - 1].trim()) {
			normalized.push("");
			changed = true;
		}
		normalized.push(...normalizedBlock);
		if (
			normalizedBlock.length !== originalBlock.length ||
			normalizedBlock.some((blockLine, offset) => blockLine !== originalBlock[offset])
		) {
			changed = true;
		}
		if (lines[closingIndex + 1]?.trim()) {
			normalized.push("");
			changed = true;
		}
		index = closingIndex + 1;
	}

	return {
		content: normalized.join(newline),
		changed,
	};
}

async function run() {
	const files = await fg("src/posts/*.md");
	let changedFiles = 0;

	for (const filePath of files) {
		const original = fs.readFileSync(filePath, "utf-8");
		const result = normalizeDisplayMath(original);

		if (!result.changed) {
			continue;
		}

		fs.writeFileSync(filePath, result.content, "utf-8");
		changedFiles++;
		console.log(`Normalized display math: ${filePath}`);
	}

	console.log(`Display math normalization complete: ${changedFiles} file(s) updated.`);
}

run();
