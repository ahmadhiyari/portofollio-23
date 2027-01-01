export function BilingualText({
  en,
  ar,
}: {
  en: string;
  ar: string;
}) {
  return (
    <>
      <span className="locale-ar">{ar}</span>
      <span className="locale-en">{en}</span>
    </>
  );
}
