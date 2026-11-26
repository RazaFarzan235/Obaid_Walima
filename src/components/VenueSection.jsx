import { MapPin } from 'lucide-react';
import Section from './Section';
import { HeartDivider } from './Ornaments';
import { mapEmbedUrl } from '../utils/maps';

/** A venue block: title, name, address, embedded Google map and a "view on maps" button. */
export default function VenueSection({ venue, buttonLabel, title }) {
  return (
    <Section>
      <MapPin className="mx-auto text-primary mb-4" size={28} />
      <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2 text-center">{venue.title}</h2>
      <HeartDivider />
      <div className="text-center mb-8">
        <p className="font-display text-xl font-semibold mb-2">{venue.name}</p>
        <p className="text-muted-foreground">{venue.address}</p>
      </div>

      <div className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-elegant mb-8">
        <iframe
          src={mapEmbedUrl(venue.mapsQuery)}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title || `${venue.title} Map`}
        />
      </div>

      <div className="max-w-sm mx-auto text-center">
        <a href={venue.mapsLink} target="_blank" rel="noopener noreferrer">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 px-4 py-2 bg-primary text-primary-foreground hover:opacity-90"
          >
            {buttonLabel}
          </button>
        </a>
      </div>
    </Section>
  );
}
