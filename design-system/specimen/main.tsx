import React from 'react';
import ReactDOM from 'react-dom/client';
import '../tokens/docket-tokens.css';
import { SpecimenApp } from './SpecimenApp';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SpecimenApp />
  </React.StrictMode>
);
