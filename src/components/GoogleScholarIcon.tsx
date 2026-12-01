// Google Scholar brand icon, drawn as an inline SVG.
// Lucide (the icon set this site uses) has no Google Scholar icon, and this
// repo has no react-icons dependency, so the glyph is inlined here instead.
// Path data: simple-icons "Google Scholar" (CC0), viewBox 0 0 24 24.
// It takes the same `size` prop as the Lucide icons, so it slots into the
// socialLinks arrays in Hero and Contact unchanged.
interface GoogleScholarIconProps {
  size?: number | string;
}

const GoogleScholarIcon = ({ size = 24 }: GoogleScholarIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  </svg>
);

export default GoogleScholarIcon;
