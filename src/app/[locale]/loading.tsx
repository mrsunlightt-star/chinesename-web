export default function Loading() {
  return (
    <div
      style={{
        minHeight: '50vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        background: '#FAF9F6',
      }}
      role="status"
      aria-label="Loading"
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          border: '3px solid var(--border-color, #E0E0E0)',
          borderTopColor: 'var(--primary-color, #D32F2F)',
          borderRadius: '50%',
          animation: 'slowRotate 0.8s linear infinite',
        }}
      />
    </div>
  );
}
