import React from 'react';
import { Link } from 'react-router-dom';

const NoMatchPage = () => (
  <div className="container not-found">
    <div className="row">
      <div className="col-md-8">
        <h1>404</h1>
        <h2>This is an error.</h2>
        <p>The requested URL was not found on this server.</p>
        <Link className="back-button" to="/">Go Back</Link>
      </div>
    </div>
  </div>
);
export default NoMatchPage;
