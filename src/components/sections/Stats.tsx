import { STATS } from '@/lib/constants';

export function Stats() {
  return (
    <section aria-label="Company highlights" className="bg-brand text-white">
      <div className="container-prose py-14 sm:py-16">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {STATS.map((stat) => (
            <li key={stat.label} className="text-center sm:text-left">
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-white/75 uppercase tracking-wider">
                {stat.label}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
