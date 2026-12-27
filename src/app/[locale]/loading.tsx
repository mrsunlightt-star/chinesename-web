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
        background: 'var(--background-color)',
      }}
      role="status"
      aria-label="Loading"
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          border: '3px solid var(--border-color, #E6DCC8)',
          borderTopColor: 'var(--primary-color, #D32F2F)',
          borderRadius: '50%',
          animation: 'slowRotate 0.8s linear infinite',
        }}
      />
    </div>
  );
}
