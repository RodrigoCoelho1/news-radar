import { NextResponse } from "next/server";
import { extract } from "@extractus/article-extractor";
import { translateToPtBR } from "@/lib/translate";

export const dynamic = "force-dynamic";

// Limpa o HTML retornado pelo extrator, mantendo parágrafos separados
function htmlToText(html = "") {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/h[1-6]>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\[\+?\d+\s*(chars?|caracteres?)\]/gi, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  const lang = searchParams.get("lang") || "en"; // "pt" = não traduz

  if (!url) {
    return NextResponse.json({ error: "URL obrigatória" }, { status: 400 });
  }

  try {
    // 1. Extrai o artigo completo da fonte
    const article = await extract(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
      },
    });

    if (!article || !article.content) {
      return NextResponse.json(
        { error: "Não foi possível extrair o conteúdo deste artigo." },
        { status: 422 }
      );
    }

    const rawText = htmlToText(article.content);

    // 2. Traduz se estiver em idioma estrangeiro
    const needsTranslation = lang !== "pt";
    const content = needsTranslation ? await translateToPtBR(rawText) : rawText;
    const translated = needsTranslation && content !== rawText;

    return NextResponse.json({
      title: article.title || null,
      content,
      translated,
      source: article.source || null,
    });
  } catch (err) {
    console.error("article extract error:", url, err?.message);
    return NextResponse.json(
      { error: "Falha ao carregar o artigo. Tente ler na fonte original." },
      { status: 500 }
    );
  }
}
