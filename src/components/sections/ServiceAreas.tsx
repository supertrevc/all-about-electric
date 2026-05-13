import { MapPin } from 'lucide-react';
import { SERVICE_AREAS } from '@/lib/constants';

export function ServiceAreas() {
  return (
    <section
      aria-labelledby="areas-heading"
      className="section bg-white"
    >
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow">Where we work</span>
            <h2 id="areas-heading" className="heading-h2 mt-3">
              Proudly serving Northwest Tucson.
            </h2>
            <p className="lead mt-5">
              We cover Oro Valley, Tucson, and SaddleBrooke, Arizona — including all the zip codes
              listed here. If you&apos;re in the area and not sure if we make it out there, just call.
            </p>
            <p className="mt-4 text-ink-muted">
              Most service calls get a response the same day during business hours.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-ink/10 bg-ink-soft p-2 shadow-card">
              <div className="grid gap-3 sm:grid-cols-3">
                {SERVICE_AREAS.map((area) => (
                  <div
                    key={area.city}
                    className="rounded-xl bg-white p-5 border border-ink/5"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin
                        className="h-4 w-4 text-accent shrink-0"
                        aria-hidden="true"
                        strokeWidth={2.5}
                      />
                      <h3 className="font-bold text-ink">{area.city}</h3>
                    </div>
                    {area.zips.length > 0 ? (
                      <ul className="mt-3 grid grid-cols-2 gap-1.5">
                        {area.zips.map((z) => (
                          <li
                            key={z}
                            className="rounded-md bg-brand-50 text-brand text-xs font-semibold text-center py-1.5"
                          >
                            {z}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm text-ink-muted">
                        Full coverage in service area
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
