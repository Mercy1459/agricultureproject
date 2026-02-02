
// Fix: Import React to resolve 'Cannot find namespace React' error for types
import React from 'react';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
}

export interface QualityStandard {
  title: string;
  description: string;
  icon: React.ReactNode;
}
