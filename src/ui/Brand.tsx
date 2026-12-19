import mark from './joha-mark.svg';

/** The brand: Joha in profile, smiling under his turban. The same file is the tab icon in index.html. */
export function BrandMark({ size = 32 }: { size?: number }) {
  return <img className="brand-mark" src={mark} width={size} height={size} alt="" />;
}
