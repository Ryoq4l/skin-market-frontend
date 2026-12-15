export default function PageBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundColor: '#1A1A1D',
        backgroundImage: [
          'radial-gradient(55% 50% at 12% 12%, rgba(195, 7, 63, 0.20) 0%, transparent 65%)',
          'radial-gradient(45% 45% at 88% 10%, rgba(149, 7, 64, 0.24) 0%, transparent 65%)',
          'radial-gradient(45% 45% at 10% 90%, rgba(111, 34, 50, 0.28) 0%, transparent 65%)',
          'radial-gradient(50% 50% at 92% 88%, rgba(195, 7, 63, 0.14) 0%, transparent 65%)',
          'radial-gradient(40% 35% at 50% 50%, rgba(149, 7, 64, 0.10) 0%, transparent 70%)',
        ].join(', '),
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,12,0.65)_100%)]" />
    </div>
  );
}
