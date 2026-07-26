import React from 'react';

// Crisp, colorful SVGs for every technology to replace broken font icons
export default function TechIcon({ name, size = 18 }) {
  const iconName = name ? name.toLowerCase().trim() : '';

  if (iconName.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    );
  }

  if (iconName.includes('linkedin')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#0A66C2" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    );
  }

  if (iconName.includes('streamlit')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 3L2 19.5h20L12 3zm0 4.5l6.5 10.5h-13L12 7.5z" fill="#FF4B4B"/>
      </svg>
    );
  }

  if (iconName.includes('nlp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>
      </svg>
    );
  }

  if (iconName.includes('pdf') || iconName.includes('docx') || iconName.includes('doc')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    );
  }

  if (iconName.includes('ats')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <circle cx="12" cy="12" r="10"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    );
  }

  if (iconName.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M11.87 2c-5.04 0-4.72 2.18-4.72 2.18l.01 2.26h4.78v.68H5.25S2 6.76 2 11.82c0 5.06 2.82 4.88 2.82 4.88h1.69v-2.38s-.09-2.84 2.8-2.84h4.81s2.68.04 2.68-2.62V4.62S17.3 2 11.87 2z" fill="#3776AB"/>
        <path d="M12.13 22c5.04 0 4.72-2.18 4.72-2.18l-.01-2.26h-4.78v-.68h6.69S22 17.24 22 12.18c0-5.06-2.82-4.88-2.82-4.88h-1.69v2.38s.09 2.84-2.8 2.84h-4.81s-2.68-.04-2.68 2.62v4.32S6.7 22 12.13 22z" fill="#FFD43B"/>
        <circle cx="9.25" cy="4.25" r="0.75" fill="#fff"/>
        <circle cx="14.75" cy="19.75" r="0.75" fill="#fff"/>
      </svg>
    );
  }

  if (iconName.includes('java') && !iconName.includes('script')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M8.85 16.92s-1.12.28-1.57.34c-1.8.22-3.66.1-5.28-.52 0 0 2.23.95 4.83.95 2.1 0 3.73-.39 3.73-.39s-1.02-.2-1.71-.38z" fill="#EA2D2E"/>
        <path d="M7.74 14.86c-1.32.22-2.73.23-4.01-.1 0 0 1.54.67 3.65.67 1.63 0 2.76-.32 2.76-.32s-.91-.12-2.4-.25z" fill="#007396"/>
        <path d="M12.9 18.52c-2.31.54-5.27.76-7.85.19 0 0 1.98.63 4.89.63 2.91 0 4.71-.53 4.71-.53s-.84-.17-1.75-.29z" fill="#EA2D2E"/>
        <path d="M14.54 11.23c1.07.97.23 2.58-.93 3.6-1.54 1.36-3.83 2.26-4.99 3.42 0 0 2.45-.63 4.31-2.02 1.76-1.31 2.37-2.66 1.61-5-1.07-3.32-3.15-4.7-3.15-4.7s.74.88.94 1.93c.3 1.55.15 1.74-2.79 2.77z" fill="#007396"/>
        <path d="M17.48 15.65c.98.05 2.52-.16 2.52-.16s-1.11-.47-2.76-.63c-1.95-.19-3.92-.09-5.83.27 0 0 2.12.33 4.19.46 1.09.07 1.88.06 1.88.06z" fill="#007396"/>
      </svg>
    );
  }

  if (iconName.includes('javascript') || iconName.includes('js')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
        <path d="M6.4 18.5v-2.2c.4.3.9.5 1.4.5.6 0 1-.2 1-.6 0-.9-2.3-.6-2.3-2.3 0-1.2.9-2 2.3-2 .6 0 1.1.1 1.5.3v2.1c-.4-.3-.9-.4-1.4-.4-.5 0-.9.2-.9.5 0 .9 2.3.6 2.3 2.4 0 1.3-1 2-2.5 2-.5 0-1.1-.1-1.4-.3zm6.5-6.5h2.4v6.8c-.4.2-1.1.3-1.8.3-1.6 0-2.6-.9-2.6-2.5 0-1.8 1.1-2.8 2.8-2.8.5 0 1 .1 1.3.3v2c-.3-.2-.7-.3-1.1-.3-.7 0-1.1.5-1.1 1.2 0 .8.4 1.2 1.1 1.2.3 0 .6-.1.8-.2v-3.7h-.9v-2.3z" fill="#000"/>
      </svg>
    );
  }

  if (iconName.includes('html')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm15.75 6.75H6.375l.375 4.5h9.375l-.563 6.188-3.562.937-3.563-.937-.225-2.438H5.813l.412 5.063L12 21.563l5.775-1.5L18.75 4.5H3.75" fill="#E34F26"/>
      </svg>
    );
  }

  if (iconName.includes('css')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm15.75 6.75H6.375l.375 4.5h9.375l-.563 6.188-3.562.937-3.563-.937-.225-2.438H5.813l.412 5.063L12 21.563l5.775-1.5L18.75 4.5H3.75" fill="#1572B6"/>
      </svg>
    );
  }

  if (iconName.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 2L2 7.7v11.5L12 25l10-5.8V7.7L12 2zm0 2.4l7.6 4.4v8.8L12 22l-7.6-4.4V8.8L12 4.4z" fill="#339933"/>
      </svg>
    );
  }

  if (iconName.includes('express')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <rect width="24" height="24" rx="4" fill="#000"/>
        <text x="12" y="16" fontSize="11" fontWeight="bold" fill="#fff" textAnchor="middle">EX</text>
      </svg>
    );
  }

  if (iconName.includes('mongo')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 2s-6 5.5-6 11.5c0 3.5 2.5 6.5 6 6.5s6-3 6-6.5C18 7.5 12 2 12 2zm0 16c-2.2 0-4-1.8-4-4 0-3.3 3.5-7.2 4-7.8.5.6 4 4.5 4 7.8 0 2.2-1.8 4-4 4z" fill="#47A248"/>
      </svg>
    );
  }

  if (iconName.includes('sql') || iconName.includes('mysql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 2C6.5 2 2 4.2 2 7v10c0 2.8 4.5 5 10 5s10-2.2 10-5V7c0-2.8-4.5-5-10-5zm0 3c4.4 0 8 1.3 8 2s-3.6 2-8 2-8-1.3-8-2 3.6-2 8-2zm0 14c-4.4 0-8-1.3-8-2v-2.2c1.9 1.2 4.8 1.9 8 1.9s6.1-.7 8-1.9V17c0 .7-3.6 2-8 2z" fill="#00758F"/>
      </svg>
    );
  }

  if (iconName.includes('scikit') || iconName.includes('learn')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <circle cx="12" cy="12" r="10" fill="#F7931E"/>
        <path d="M7 12l3 3 7-7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }

  if (iconName.includes('pandas')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <rect x="3" y="4" width="4" height="16" rx="2" fill="#150458"/>
        <rect x="10" y="4" width="4" height="12" rx="2" fill="#E70488"/>
        <rect x="17" y="8" width="4" height="12" rx="2" fill="#00C0EF"/>
      </svg>
    );
  }

  if (iconName.includes('numpy')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M4 4h4v16H4V4zm12 0h4v16h-4V4zM8 4l8 16h-3.5L4.5 4H8z" fill="#013243"/>
      </svg>
    );
  }

  if (iconName.includes('matplotlib')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M3 18h18v2H3v-2zm2-4l4-6 4 4 6-8v10H5v-0z" fill="#11557C"/>
      </svg>
    );
  }

  if (iconName.includes('code') || iconName.includes('vscode')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M17.5 2.5L23 5v14l-5.5 2.5L2 14.5 7.5 12 2 9.5 17.5 2.5zM17.5 6L11 12l6.5 6V6z" fill="#007ACC"/>
      </svg>
    );
  }

  if (iconName.includes('jupyter')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 4a8 8 0 00-7.5 5.2A8.1 8.1 0 0012 20a8 8 0 007.5-5.2A8.1 8.1 0 0012 4z" fill="#F37626"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="#767676"/>
        <circle cx="6.5" cy="17.5" r="1.5" fill="#767676"/>
      </svg>
    );
  }

  if (iconName.includes('colab') || iconName.includes('google colab')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
        <path d="M12 2.5a9.5 9.5 0 0 0-6.7 16.2 9.5 9.5 0 0 0 13.4-13.4A9.4 9.4 0 0 0 12 2.5zm0 16a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13z" fill="#F9AB00"/>
        <path d="M8.5 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0z" fill="#E37400"/>
      </svg>
    );
  }

  // Fallback icon
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
