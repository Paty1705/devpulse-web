import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Aviso de privacidad · DevPulse',
};

const CONTACTO = 'marap275@gmail.com';

export default function Privacidad() {
  return (
    <main className="min-h-screen flex justify-center p-4 md:p-8">
      <article className="glass-panel rounded-[32px] w-full max-w-[760px] p-6 md:p-10 flex flex-col gap-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[var(--text-primary)]">Aviso de privacidad</h1>
          <p className="text-sm">Última actualización: 7 de diciembre de 2026</p>
        </header>

        <p>
          DevPulse es la herramienta interna del área de sistemas para llevar proyectos, tareas, juntas y avances del equipo.
          Aquí te explicamos qué datos usamos y para qué.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Qué datos usamos</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>
              <strong>Al entrar con Google o GitHub:</strong> tu nombre, correo y foto de perfil, para crear tu cuenta e identificarte dentro del equipo.
            </li>
            <li>
              <strong>Google Calendar:</strong> solo si tú lo conectas, DevPulse crea, cambia o cancela en tu calendario los eventos de las juntas que tú programas en la app. No lee ni guarda el resto de tu calendario.
            </li>
            <li>
              <strong>GitHub:</strong> datos de tus repositorios y actividad, solo para mostrar avances de los proyectos.
            </li>
            <li>
              <strong>Lo que registras en la app:</strong> proyectos, tareas, comentarios, juntas y, si las grabas, el audio y su transcripción.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Con quién se comparten</h2>
          <p>
            No vendemos ni compartimos tus datos con fines de publicidad. Solo los procesan los servicios que hacen funcionar la app:
            Supabase (base de datos y acceso), Vercel (alojamiento) y Google Gemini (transcribir juntas y sugerir tareas).
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Uso de datos de Google</h2>
          <p>
            El uso que DevPulse hace de la información recibida de las APIs de Google cumple con la{' '}
            <a className="underline" href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
              Política de datos de usuario de los servicios de API de Google
            </a>
            , incluidos los requisitos de uso limitado.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Tus opciones</h2>
          <p>
            Puedes quitarle el acceso a DevPulse cuando quieras desde{' '}
            <a className="underline" href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">tu cuenta de Google</a>
            {' '}o desde la configuración de GitHub. Si quieres que borremos tu cuenta y tus datos, escríbenos a{' '}
            <a className="underline" href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.
          </p>
        </section>

        <Link href="/" className="text-sm underline self-start">Volver al inicio</Link>
      </article>
    </main>
  );
}
