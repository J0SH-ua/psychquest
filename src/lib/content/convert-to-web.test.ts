import { describe, expect, it } from "vitest";
import {
  buildDocFromStructuredMarkdown,
  convertExistingOriginalToWebFormat,
  convertHtmlStringToWebDoc,
  extractStructuredMarkdownFromPdfBytes,
  MAX_UPLOAD_MODULE_BYTES,
} from "./convert-to-web";
import { MAX_DOCX_BYTES } from "./docx-import";

const MODULE_ID = "11111111-1111-4111-8111-111111111111";

describe("30 MB upload threshold & Website Format conversion", () => {
  it("sets upload limit to 30 MB across DOCX and general upload converters", () => {
    expect(MAX_UPLOAD_MODULE_BYTES).toBe(30 * 1024 * 1024);
    expect(MAX_DOCX_BYTES).toBe(30 * 1024 * 1024);
  });

  it("converts structured markdown & definition lines into Website Format sections and key terms", () => {
    const raw = [
      "# Cognitive Development",
      "Schema: A mental framework used to organize and interpret incoming information.",
      "## Assimilation and Accommodation",
      "- Assimilation: Incorporating new experiences into existing mental schemas.",
      "- Accommodation: Modifying existing schemas to fit novel information.",
    ].join("\n\n");

    const { title, doc } = buildDocFromStructuredMarkdown(raw, MODULE_ID);
    expect(title).toBe("Cognitive Development");
    expect(doc.content.some((b) => b.type === "heading")).toBe(true);
    expect(doc.content.some((b) => b.type === "bulletList")).toBe(true);
  });

  it("converts HTML with tables and headings into native Website Format sections", () => {
    const html = `
      <html><body>
        <h1>Neurotransmitters Overview</h1>
        <p><strong>Dopamine</strong> regulates reward prediction and motor control.</p>
        <table>
          <tr><th>Neurotransmitter</th><th>Primary Function</th></tr>
          <tr><td>Serotonin</td><td>Mood stabilization and sleep regulation</td></tr>
          <tr><td>GABA</td><td>Major inhibitory signaling across synapses</td></tr>
        </table>
      </body></html>
    `;
    const res = convertHtmlStringToWebDoc(html, MODULE_ID, "Fallback");
    expect(res.title).toBe("Neurotransmitters Overview");
    expect(res.sections.length).toBeGreaterThanOrEqual(1);
    expect(res.terms.some((t) => t.normalized === "dopamine")).toBe(true);
  });

  it("extracts headings, paragraphs, and terms from uncompressed PDF text streams", async () => {
    const pdfSample = [
      "%PDF-1.4",
      "1 0 obj << /Type /Page >> endobj",
      "2 0 obj << /Length 180 >>",
      "stream",
      "BT",
      "/F1 18 Tf",
      "72 720 Td",
      "(CHAPTER 1 Classical Conditioning) Tj",
      "/F1 11 Tf",
      "0 -24 Td",
      "(Operant Conditioning: Learning shaped by reinforcement and punishment.) Tj",
      "ET",
      "endstream",
      "endobj",
    ].join("\n");

    const bytes = new TextEncoder().encode(pdfSample);
    const extracted = await extractStructuredMarkdownFromPdfBytes(
      bytes,
      "Conditioning Handout",
    );
    expect(extracted.extractedChars).toBeGreaterThan(20);
    expect(extracted.markdown).toContain("Classical Conditioning");
    expect(extracted.markdown).toContain("Operant Conditioning");
  });

  it("converts an existing UploadedOriginalFormat record to Website Format on demand", async () => {
    const res = await convertExistingOriginalToWebFormat({
      moduleId: MODULE_ID,
      currentTitle: "Memory Systems",
      originalFormat: {
        fileName: "memory-systems.md",
        kind: "markdown",
        rawText:
          "# Memory Systems\n\nWorking Memory: Active short-term manipulation of verbal and visuospatial information.\n\n## Long-Term Consolidation\n\n**Episodic memory** stores autobiographical events.",
      },
    });

    expect(res.sections.length).toBe(2);
    expect(res.terms.length).toBeGreaterThanOrEqual(2);
  });
});
