import Head from 'next/head'
import Header from '../components/Header'
import { STORE_NAME } from '../lib/utils'

const Section = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
    {children}
  </div>
)

const Row = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
    <span className="text-gray-600 dark:text-gray-400">{label}</span>
    <span className="font-semibold text-gray-900 dark:text-white">{value}</span>
  </div>
)

export default function Info() {
  return (
    <>
      <Head>
        <title>Cómo pedir — {STORE_NAME}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />

        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-5">

          <Section title="🛒 Cómo hacer un pedido">
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2"><span className="font-bold text-indigo-600">1.</span> Elige el producto que quieras del catálogo</li>
              <li className="flex gap-2"><span className="font-bold text-indigo-600">2.</span> Pulsa el botón verde <strong>Pedir</strong> — te abre WhatsApp directamente</li>
              <li className="flex gap-2"><span className="font-bold text-indigo-600">3.</span> Dime talla, versión y cualquier personalización</li>
              <li className="flex gap-2"><span className="font-bold text-indigo-600">4.</span> Confirmo disponibilidad y te doy el total con envío</li>
              <li className="flex gap-2"><span className="font-bold text-indigo-600">5.</span> Pagas por PayPal y te mando el seguimiento</li>
            </ol>
          </Section>

          <Section title="✍️ Opciones extra">
            <div className="space-y-0">
              <Row label="Cuello polo" value="+2€" />
              <Row label="Talla 2XL o superior" value="+2€" />
              <Row label="Parche (Champions, Liga...)" value="+2€" />
              <Row label="Personalización (nombre + número)" value="+5€" />
              <Row label="Manga larga" value="+3€" />
            </div>
            <p className="mt-3 text-sm text-gray-500">Indícame los extras al hacer el pedido por WhatsApp.</p>
          </Section>

          <Section title="📦 Envío a España">
            <div className="space-y-0">
              <Row label="1 artículo" value="5€ envío" />
              <Row label="2 artículos" value="4€ envío" />
              <Row label="3 artículos" value="3€ envío" />
              <Row label="4 o más" value="🎉 Envío GRATIS" />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              ⚠️ Baleares y Canarias pueden tener diferencia de envío. Consúltame antes.
            </p>
          </Section>

          <Section title="⏱️ Plazo de entrega">
            <div className="space-y-0">
              <Row label="Producción" value="3–5 días hábiles" />
              <Row label="Envío internacional" value="6–10 días hábiles" />
              <Row label="Total estimado" value="10–15 días hábiles" />
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Recibirás un número de seguimiento para rastrear tu paquete en todo momento.
            </p>
            <a
              href="http://193.112.141.69:8082/trackIndex.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-indigo-600 hover:underline"
            >
              🔍 Rastrear mi pedido →
            </a>
          </Section>

          <Section title="💳 Pago">
            <p className="text-gray-700">Aceptamos <strong>PayPal</strong>. Te envío el enlace de pago una vez confirmado el pedido.</p>
          </Section>

          <div className="text-center py-4">
            <a
              href="/"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Ver catálogo
            </a>
          </div>

        </main>
      </div>
    </>
  )
}
