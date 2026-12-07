/**
 * Runs on every route change: an orange panel lifts off the new page like a
 * wipe transition. Pure CSS, so it also works before JavaScript loads.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="page-wipe" />
      {children}
    </>
  );
}
