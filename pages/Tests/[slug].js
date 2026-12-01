import { useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';
import ButtonLink from '@/components/ui/ButtonLink';
import { IconAlert, IconCheck, IconLock } from '@/components/ui/Icons';
import { getTestBySlug, maxScore, tests } from '@/data/tests';
import { site } from '@/data/site';

export async function getStaticPaths() {
  return {
    paths: tests.map((test) => ({ params: { slug: test.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const test = getTestBySlug(params.slug);
  if (!test) return { notFound: true };
  return { props: { test } };
}

// Aviso de ayuda inmediata (pregunta sensible, p. ej. ideación suicida).
const CrisisNotice = () => (
  <div role="alert" className="rounded-2xl border-t-4 border-yellow-400 bg-white p-6 shadow-md">
    <div className="flex gap-4">
      <div className="w-12 h-12 shrink-0 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center">
        <IconAlert className="w-6 h-6" />
      </div>
      <div className="flex flex-col gap-2 text-gray-700">
        <p className="text-lg font-bold text-gray-800">No estás solo. Pide ayuda ahora.</p>
        <p>
          Si estás pensando en hacerte daño, llama a la <strong>Línea de la Vida: 800 911 2000</strong>{' '}
          (gratuita, 24 horas) o al <strong>911</strong> en caso de emergencia.
        </p>
        <p>
          También puedes llamar a nuestra línea de ayuda:{' '}
          <a href={site.phoneHref} className="font-bold text-blue-600 hover:text-blue-700">
            {site.phone}
          </a>
          .
        </p>
      </div>
    </div>
  </div>
);

const TestPage = ({ test }) => {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const resultRef = useRef(null);

  const total = test.questions.length;
  const answered = Object.keys(answers).length;
  const score = Object.values(answers).reduce((sum, value) => sum + value, 0);
  const max = maxScore(test);
  const result = test.results?.find((range) => score >= range.min && score <= range.max) ?? null;
  const alertTriggered = test.alertQuestion !== null && (answers[test.alertQuestion] ?? 0) > 0;
  const topValue = Math.max(...test.options.map((option) => option.value));
  const topCount = Object.values(answers).filter((value) => value === topValue).length;

  const answer = (index, value) => {
    setAnswers((current) => ({ ...current, [index]: value }));
    setShowResult(false);
  };

  const seeResult = () => {
    setShowResult(true);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const restart = () => {
    setAnswers({});
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout>
      <Head>
        <title>{`${test.title} | Unidos Para Siempre`}</title>
        <meta name="description" content={test.description} key="description" />
      </Head>

      {/* Encabezado */}
      <section className="bg-blue-900 px-6 pt-20 pb-12 text-center text-white">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-sm font-bold tracking-widest uppercase text-green-400">Test de orientación</span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">{test.title}</h1>
          <p className="text-lg text-blue-100">{test.description}</p>
          <p className="text-blue-100">{test.instructions}</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-blue-50">
            <IconLock className="w-4 h-4" />
            Tus respuestas no se guardan ni se envían.
          </p>
        </div>
      </section>

      <section className="bg-blue-900 pb-24">
        {/* Progreso */}
        <div className="sticky top-20 z-20 bg-blue-900/95 backdrop-blur border-b border-white/10">
          <div className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-4 text-sm text-white">
            <span className="shrink-0 font-semibold">
              {answered} de {total}
            </span>
            <div
              className="h-2 flex-1 rounded-full bg-white/15 overflow-hidden"
              role="progressbar"
              aria-label="Preguntas respondidas"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={answered}
            >
              <div
                className="h-full rounded-full bg-green-500 transition-all duration-300"
                style={{ width: `${(answered / total) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 flex flex-col gap-5">
          {test.questions.map((question, index) => (
            <div key={question} className="flex flex-col gap-4">
              <fieldset className="rounded-2xl border-t-4 border-green-500 bg-white p-5 sm:p-6 shadow-md">
                <legend className="sr-only">Pregunta {index + 1}</legend>
                <div className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-700 font-extrabold flex items-center justify-center"
                  >
                    {index + 1}
                  </span>
                  <p className="pt-1 text-[17px] font-semibold leading-snug text-gray-800">{question}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 sm:pl-[52px]">
                  {test.options.map((option) => {
                    const selected = answers[index] === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer select-none rounded-full border-2 px-4 py-2 min-h-[44px] inline-flex items-center text-sm font-bold transition-colors focus-within:ring-2 focus-within:ring-blue-400 focus-within:ring-offset-2 ${
                          selected
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q${index}`}
                          value={option.value}
                          checked={selected}
                          onChange={() => answer(index, option.value)}
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {index === test.alertQuestion && alertTriggered && <CrisisNotice />}
            </div>
          ))}

          {/* Ver resultado */}
          <div className="mt-4 flex flex-col items-center gap-3 text-center">
            <button
              type="button"
              onClick={seeResult}
              disabled={answered < total}
              className="min-h-[44px] rounded-full bg-green-500 px-9 py-4 text-lg font-bold text-black transition duration-300 hover:bg-yellow-400 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-green-500"
            >
              Ver mi resultado
            </button>
            {answered < total && (
              <p className="text-sm text-blue-100" aria-live="polite">
                Te faltan {total - answered} {total - answered === 1 ? 'pregunta' : 'preguntas'} por responder.
              </p>
            )}
          </div>

          {/* Resultado */}
          {showResult && (
            <div ref={resultRef} className="scroll-mt-40 mt-6 flex flex-col gap-5" aria-live="polite">
              {alertTriggered && <CrisisNotice />}

              <div
                className={`rounded-2xl border-t-4 bg-white p-6 sm:p-10 shadow-xl ${
                  result && result.level !== 'ok' ? 'border-yellow-400' : 'border-green-500'
                }`}
              >
                <p className="text-sm font-bold tracking-widest uppercase text-blue-600">Tu resultado</p>
                <p className="mt-2 text-5xl font-extrabold text-blue-700">
                  {score} <span className="text-2xl font-bold text-gray-500">de {max}</span>
                </p>
                <p className="text-gray-600">{test.scoreLabel}</p>

                {result ? (
                  <div className="mt-6 flex flex-col gap-2">
                    <p className="text-2xl font-extrabold text-gray-800">{result.title}</p>
                    <p className="text-[17px] leading-relaxed text-gray-700">{result.text}</p>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-col gap-2 text-[17px] leading-relaxed text-gray-700">
                    {topCount > 0 && (
                      <p>
                        Respondiste <strong>“{test.options.find((o) => o.value === topValue).label}”</strong> en{' '}
                        <strong>{topCount}</strong> de {total} preguntas.
                      </p>
                    )}
                    <p>
                      Si te identificaste con varias de estas situaciones, hablar con un especialista puede
                      ayudarte. Nuestro equipo puede orientarte sin compromiso.
                    </p>
                  </div>
                )}

                {test.recommendations && (
                  <div className="mt-6">
                    <p className="font-bold text-gray-800">Recomendaciones</p>
                    <ul className="mt-3 flex flex-col gap-3">
                      {test.recommendations.map((item) => (
                        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-gray-700">
                          <span className="mt-0.5 w-6 h-6 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                            <IconCheck className="w-4 h-4" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {test.note && (
                  <p className="mt-6 rounded-xl bg-blue-50 p-4 text-sm leading-relaxed text-gray-700">
                    <strong>Atención:</strong> {test.note}
                  </p>
                )}

                <p className="mt-4 text-sm text-gray-500">
                  Este test es una herramienta de orientación y no sustituye una valoración profesional.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={site.phoneHref} size="md">
                    Llamar: {site.phone}
                  </ButtonLink>
                  <ButtonLink href={site.whatsappHref} variant="yellow" size="md">
                    WhatsApp
                  </ButtonLink>
                  <button
                    type="button"
                    onClick={restart}
                    className="min-h-[44px] rounded-full border-2 border-gray-300 px-6 py-3 font-bold text-gray-700 hover:border-blue-500 hover:text-blue-700 transition-colors"
                  >
                    Volver a empezar
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/#tests" className="font-bold text-green-400 hover:text-green-300 transition-colors">
              ← Ver otros tests
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TestPage;
