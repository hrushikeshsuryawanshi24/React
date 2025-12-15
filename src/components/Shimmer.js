const Shimmer = () => {
  const placeholders = Array.from({ length: 8 });

  return (
    <>
      <div className="shimmer-wrapper">
        {placeholders.map((_, idx) => (
          <div className="shimmer-card" key={idx}>
            <div className="shimmer-image" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              <div className="shimmer-line long" />
              <div className="shimmer-line medium" />
              <div className="shimmer-line short" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Shimmer;