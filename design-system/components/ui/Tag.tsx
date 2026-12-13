import React from 'react';
import { Plus, X } from 'lucide-react';
import './DocketPrimitives.css';

export interface TagProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}

export const Tag: React.FC<TagProps> = ({ label, selected = false, onClick }) => (
  <button type="button" className={`dk-tag ${selected ? 'is-selected' : ''}`} onClick={onClick}>
    <span>{label}</span>
    {selected ? <X size={13} /> : <Plus size={13} />}
  </button>
);
