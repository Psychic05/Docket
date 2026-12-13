import React from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';
import './DocketPrimitives.css';

export interface PopupProps {
  message: string | null;
  onDismiss: () => void;
}

export const Popup: React.FC<PopupProps> = ({ message, onDismiss }) => {
  if (!message) return null;
  return (
    <div className="dk-snackbar" role="status">
      <span>{message}</span>
      <IconButton variant="transparent" aria-label="Dismiss" onClick={onDismiss} style={{ width: 24, height: 24 }}>
        <X size={14} />
      </IconButton>
    </div>
  );
};

export const Snackbar = Popup;
