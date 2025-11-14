
import type React from 'react';

export interface Dashboard {
  id: string;
  name: string;
  icon: React.ElementType;
}

export interface PowerBIReport {
  id: string;
  url: string;
  title: string;
  description?: string;
}
