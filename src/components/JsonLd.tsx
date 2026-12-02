/**
 * Bloc JSON-LD. Les `<` sont échappés pour qu'un titre venu de Ghost ne puisse pas fermer la
 * balise `<script>`.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
