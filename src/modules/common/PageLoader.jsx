import React from 'react';

// A plain CSS spinner keeps the loading state independent of any UI library.
const PageLoader = () => (
  <div className="page-loader" role="status" aria-label="Loading">
    <span className="spinner" />
  </div>
);

export default PageLoader;
