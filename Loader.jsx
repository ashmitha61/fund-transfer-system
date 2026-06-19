function Loader() {
  return (
    <div className="loader-wrap" aria-live="polite" aria-label="Loading">
      <div className="loader-spinner" />
      <p>Processing secure request...</p>
    </div>
  );
}

export default Loader;
