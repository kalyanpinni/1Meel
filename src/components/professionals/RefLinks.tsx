import { Link } from 'react-router-dom';

export function RefLinks({ ids }: { ids: number[] }) {
  return (
    <span className="inline-flex flex-wrap gap-1 align-baseline">
      {ids.map((id) => (
        <Link
          key={id}
          to={`/professionals/knowledge-center#legacy-ref-${id}`}
          aria-label={`Supporting literature reference ${id}`}
          className="rounded bg-navy-50 px-1.5 py-0.5 text-xs font-semibold text-navy-700 transition-colors hover:bg-teal-50 hover:text-teal-800"
        >
          [L{id}]
        </Link>
      ))}
    </span>
  );
}
