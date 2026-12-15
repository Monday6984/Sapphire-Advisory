import type { StringInputProps, TextInputProps } from 'sanity';

type Props = (StringInputProps | TextInputProps) & { ideal: [number, number] };

const COLOURS = { empty: '#6e7683', short: '#6e7683', good: '#1f7a4d', long: '#a15c00' };

/**
 * The normal text input with a live character count underneath, so editors
 * can see when a meta title or description is a good length.
 */
export function CharCountInput(props: Props) {
  const { ideal, value, renderDefault } = props;
  const [min, max] = ideal;
  const length = (value || '').length;

  const state = length === 0 ? 'empty' : length > max ? 'long' : length < min ? 'short' : 'good';
  const hint = {
    empty: 'Empty: the post title or summary is used instead.',
    short: 'A little short: there is room for more detail.',
    good: 'Good length.',
    long: 'Too long: search results will cut it off.',
  }[state];

  return (
    <div>
      {renderDefault(props)}
      <p
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
          margin: '8px 0 0',
          fontSize: 13,
          color: COLOURS[state],
        }}
        aria-live="polite"
      >
        <span>{hint}</span>
        <strong>
          {length} / {max}
        </strong>
      </p>
    </div>
  );
}
