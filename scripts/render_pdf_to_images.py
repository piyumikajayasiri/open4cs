import fitz # PyMuPDF
import sys
import os

def render_pdf(pdf_path, output_dir):
    os.makedirs(output_dir, exist_ok=True)
    doc = fitz.open(pdf_path)
    base_name = os.path.splitext(os.path.basename(pdf_path))[0]
    generated_images = []
    for i, page in enumerate(doc):
        pix = page.get_pixmap(dpi=150)
        out_file = os.path.join(output_dir, f"{base_name}_page_{i+1}.png")
        pix.save(out_file)
        generated_images.append(out_file)
        print(f"Rendered: {out_file}")
    return generated_images

if __name__ == "__main__":
    if len(sys.argv) > 1:
        render_pdf(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "sample-reports/rendered")
    else:
        for f in os.listdir("sample-reports"):
            if f.endswith(".pdf"):
                render_pdf(os.path.join("sample-reports", f), "sample-reports/rendered")
