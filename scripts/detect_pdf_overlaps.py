import pymupdf
import os

def check_pdf(pdf_path):
    doc = pymupdf.open(pdf_path)
    print(f"\n--- Checking: {pdf_path} (Pages: {len(doc)}) ---")
    for page_idx, page in enumerate(doc):
        blocks = page.get_text("blocks")
        # Check text spans and rects
        text_page = page.get_text("words") # (x0, y0, x1, y1, word, block_no, line_no, word_no)
        # Check if words from different blocks or lines have overlapping y and x
        lines = []
        for b in blocks:
            # b: (x0, y0, x1, y1, text, block_no, block_type)
            if b[6] == 0: # text block
                lines.append((b[0], b[1], b[2], b[3], b[4].strip()))
        
        # Check bounding box overlaps between lines
        overlaps = []
        for i in range(len(lines)):
            for j in range(i + 1, len(lines)):
                b1 = lines[i]
                b2 = lines[j]
                # Check rectangle overlap with some tolerance
                x_overlap = max(0, min(b1[2], b2[2]) - max(b1[0], b2[0]))
                y_overlap = max(0, min(b1[3], b2[3]) - max(b1[1], b2[1]))
                if x_overlap > 10 and y_overlap > 3: # significant overlap
                    overlaps.append((b1, b2, x_overlap, y_overlap))
        
        if overlaps:
            print(f"  Page {page_idx + 1} has {len(overlaps)} text overlap(s):")
            for b1, b2, xo, yo in overlaps:
                print(f"    Overlap ({xo:.1f}x{yo:.1f}): '{b1[4][:30]}...' collides with '{b2[4][:30]}...'")
        else:
            print(f"  Page {page_idx + 1}: No text block bounding box collisions detected.")

for f in os.listdir("sample-reports"):
    if f.endswith(".pdf"):
        check_pdf(os.path.join("sample-reports", f))
