import { useMemo, useState } from 'react';
import { Icon } from 'pirates-ui-kit';
import { Callout, DocPage, Example, PropsTable, Section } from '../lib/doc';

// Every name handled in src/components/icon/Icon.tsx.
const ICON_NAMES = [
  'send', 'closeMail', 'Mail', 'notes', 'calendar', 'Calendar', 'resetTime',
  'Clockwise', 'Timer', 'chevronDown', 'chevronRight', 'warning', 'Danger',
  'xcircle', 'checkCircle', 'checkMark', 'tick', 'closeCircle', 'X', 'Xmark',
  'search', 'group', 'Members', 'user', 'plus', 'billDiagonal', 'Payments',
  'phone', 'messageBubble', 'bell', 'sun', 'moon', 'rank', 'Reports',
  'backspace', 'line', 'Navbar', 'Dashboard', 'More', 'Settings', 'Marketing',
  'gymlogo', 'uploadphoto',
];

function IconGallery() {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const names = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_NAMES.filter((n) => n.toLowerCase().includes(q));
  }, [query]);

  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(name);
      setCopied(name);
      setTimeout(() => setCopied(null), 1200);
    } catch {
      // Clipboard unavailable; the name is visible on the tile anyway.
    }
  };

  return (
    <div>
      <input
        className="doc-search"
        type="search"
        placeholder={`Search ${ICON_NAMES.length} icons`}
        aria-label="Search icons"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="icon-grid">
        {names.map((name) => (
          <button
            key={name}
            type="button"
            className="icon-tile"
            onClick={() => copy(name)}
            title={`Copy "${name}"`}
          >
            <span className="icon-tile__glyph">
              <Icon
                iconName={name}
                width="28px"
                height="28px"
                iconColor="currentColor"
                borderProperty="none"
              />
            </span>
            <code>{copied === name ? 'Copied' : name}</code>
          </button>
        ))}
      </div>
      {names.length === 0 && <p className="doc-muted">No icon matches “{query}”.</p>}
    </div>
  );
}

export default function IconPage() {
  return (
    <DocPage
      title="Icon"
      importName="Icon"
      description="The kit's built-in SVG icons. Button, Snackbar, Svgheading and Switch accept the same names."
    >
      <Section title="Examples">
        <Example file="icon/Basic" title="Size and colour" />
      </Section>

      <Section title="All icons">
        <p>Click an icon to copy its name. Names are case-sensitive.</p>
        <IconGallery />
        <Callout title="Fixed colours">
          <code>messageBubble</code>, <code>closeCircle</code>,{' '}
          <code>gymlogo</code> and <code>uploadphoto</code> ignore{' '}
          <code>iconColor</code>. An unknown name renders nothing.
        </Callout>
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'iconName', type: 'string', required: true, description: 'One of the names above.' },
            { name: 'width', type: 'string', required: true, description: 'CSS width, e.g. "24px".' },
            { name: 'height', type: 'string', required: true, description: 'CSS height, e.g. "24px".' },
            {
              name: 'iconColor',
              type: 'string',
              required: true,
              description: 'Stroke colour. "currentColor" follows the surrounding text colour.',
            },
            {
              name: 'borderProperty',
              type: 'string',
              required: true,
              description: 'CSS border on the svg (most icons). Usually "none".',
            },
          ]}
        />
      </Section>
    </DocPage>
  );
}
