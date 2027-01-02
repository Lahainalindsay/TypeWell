import type { Metadata } from "next";
import LocalizedTypingPage from "../../../src/features/localized/LocalizedTypingPage";
import { spanishTypingContent as content } from "../../../src/features/localized/additionalContent";
import { localizedTypingMetadata, localizedTypingSchema } from "../../../src/features/localized/seo";
import styles from "../../../src/features/localized/LocalizedTypingPage.module.css";

export const metadata: Metadata = localizedTypingMetadata(content);

export default function SpanishTypingTestPage() {
  return (
    <>
      <LocalizedTypingPage content={content} related={
        <section className={styles.guideCard}>
          <h2>Pruebas de mecanografía en inglés</h2>
          <p>Si también escribes en inglés, mide tu velocidad con la <a href="/" hrefLang="en">prueba de palabras por minuto en inglés</a>. Para practicar con un texto más largo, usa la <a href="/3-page-typing-test/" hrefLang="en">prueba de mecanografía de tres páginas en inglés</a>.</p>
        </section>
      } />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localizedTypingSchema(content)) }} />
    </>
  );
}
