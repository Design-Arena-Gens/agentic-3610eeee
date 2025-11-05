import { notFound } from 'next/navigation';
import Link from 'next/link';
import { LAWS } from '../../../data/laws';

interface Params { params: { id: string } }

export function generateStaticParams() {
  return LAWS.map((l) => ({ id: l.id }));
}

export const dynamicParams = false;

export default function LawDetailPage({ params }: Params) {
  const law = LAWS.find((l) => l.id === params.id);
  if (!law) return notFound();
  return (
    <main className="space-y-4">
      <Link href="/" className="text-sm text-brand-600 underline">? Back to search</Link>
      <h2 className="text-2xl font-bold text-brand-700">{law.title}</h2>
      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
        <span className="rounded bg-brand-50 px-2 py-1 text-brand-700">{law.category}</span>
        {law.year && <span>{law.year}</span>}
        {law.authority && <span>{law.authority}</span>}
      </div>
      {law.summary && <p className="text-gray-700">{law.summary}</p>}
      {law.body && (
        <article className="prose max-w-none">
          <p>{law.body}</p>
        </article>
      )}
      {law.sections && law.sections.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold">Key Sections</h3>
          <ul className="list-inside list-disc text-sm text-gray-700">
            {law.sections.map((s) => (
              <li key={s.code}><span className="font-medium">{s.code}:</span> {s.title}</li>
            ))}
          </ul>
        </div>
      )}
      {law.tags && (
        <div className="flex flex-wrap gap-2 text-xs text-gray-500">
          {law.tags.map((t) => (
            <span key={t} className="rounded bg-gray-100 px-2 py-1">#{t}</span>
          ))}
        </div>
      )}
      {law.sourceUrl && (
        <a href={law.sourceUrl} target="_blank" rel="noreferrer" className="text-sm text-brand-600 underline">
          View official source
        </a>
      )}
      <p className="mt-6 text-xs text-gray-500">Disclaimer: For reference only. Verify with official publications and consult professionals.</p>
    </main>
  );
}
