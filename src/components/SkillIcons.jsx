import React from 'react';

const ICON_MAP = {
  HTML: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3Z" fill="#E34F26" />
      <path d="M12 4.5v15.5l5.2-1.45L18.4 4.5H12Z" fill="#EF652A" />
      <path d="M7.5 8h9l-.25 2.5H9.8l.2 2.2h6.05l-.55 5.3-3.5 1-3.5-1-.22-2.5h2.2l.12 1.1 1.4.4 1.4-.4.2-2.4H8.05L7.5 8Z" fill="#FFFFFF" />
    </svg>
  ),
  CSS: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3Z" fill="#1572B6" />
      <path d="M12 4.5v15.5l5.2-1.45L18.4 4.5H12Z" fill="#33A9DC" />
      <path d="M7.5 8h9l-.3 2.5H9.8l.18 2h6.02l-.55 5.5-3.45 1-3.45-1-.2-2.3h2.15l.12 1 1.38.4 1.38-.4.18-2.2H8.05L7.5 8Z" fill="#FFFFFF" />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#0EA5E9" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#0EA5E9" strokeWidth="1.5" />
    </svg>
  ),
  JavaScript: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#F7DF1E" />
      <path d="M10.2 11.5v4.8c0 1.45-.8 2.2-2.05 2.2-.85 0-1.45-.4-1.85-.95l1.2-.85c.22.33.42.5.75.5.42 0 .68-.22.68-.85V11.5h1.27Zm2.45 5.45c.4.65.95 1.05 1.85 1.05.75 0 1.25-.38 1.25-.9 0-.62-.48-.85-1.35-1.22l-.48-.2c-1.35-.58-2.25-1.3-2.25-2.82 0-1.4 1.08-2.46 2.75-2.46 1.2 0 2.05.42 2.65 1.5l-1.45.92c-.32-.58-.68-.8-1.2-.8-.55 0-.9.35-.9.8 0 .56.35.78 1.15 1.12l.48.2c1.6.68 2.5 1.38 2.5 2.95 0 1.68-1.32 2.62-3.1 2.62-1.72 0-2.82-.82-3.35-1.9l1.45-.86Z" fill="#1A1C1C" />
    </svg>
  ),
  'Responsive UI Design': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="15" height="11" rx="2" stroke="#1A1C1C" fill="rgba(0, 168, 37, 0.1)" />
      <path d="M6 19h7" stroke="#1A1C1C" />
      <path d="M9.5 15v4" stroke="#1A1C1C" />
      <rect x="14.5" y="9" width="7" height="11" rx="1.5" fill="#FFFFFF" stroke="#00A825" />
      <line x1="17.5" y1="17.5" x2="18.5" y2="17.5" stroke="#00A825" />
    </svg>
  ),
  Bootstrap: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#7952B3" />
      <path d="M8.5 7h4.2c1.75 0 2.9.85 2.9 2.35 0 1-.55 1.75-1.45 2.05v.05c1.15.25 1.85 1.05 1.85 2.25 0 1.65-1.25 2.6-3.2 2.6H8.5V7Zm2.05 3.85h1.85c.85 0 1.35-.4 1.35-1.1s-.5-1.05-1.35-1.05h-1.85v2.15Zm0 3.75h2c.95 0 1.5-.42 1.5-1.18s-.55-1.15-1.5-1.15h-2v2.33Z" fill="#FFFFFF" />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11.9 3c-4.2 0-3.95 1.82-3.95 1.82l.01 1.88h4.02v.57H6.38S3.5 6.94 3.5 11.2c0 4.26 2.35 4.1 2.35 4.1h1.4v-1.97s-.08-2.35 2.31-2.35h4.05s2.28.04 2.28-2.2V5.15S16.25 3 11.9 3Zm-2.18 1.24a.73.73 0 1 1 0 1.46.73.73 0 0 1 0-1.46Z" fill="#3776AB" />
      <path d="M12.1 21c4.2 0 3.95-1.82 3.95-1.82l-.01-1.88h-4.02v-.57h5.6s2.88.33 2.88-3.93c0-4.26-2.35-4.1-2.35-4.1h-1.4v1.97s.08 2.35-2.31 2.35H10.4s-2.28-.04-2.28 2.2v3.63S7.75 21 12.1 21Zm2.18-1.24a.73.73 0 1 1 0-1.46.73.73 0 0 1 0 1.46Z" fill="#FFD43B" />
    </svg>
  ),
  Django: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#092E20" />
      <path d="M10.4 6.5h1.9v8.8c-1.05.2-1.82.28-2.65.28-2.5 0-3.8-1.12-3.8-3.28 0-2.08 1.38-3.42 3.52-3.42.34 0 .6.04 1.03.14V6.5Zm0 4.02c-.28-.1-.52-.14-.82-.14-1.15 0-1.82.7-1.82 1.92 0 1.2.62 1.85 1.8 1.85.25 0 .48-.02.84-.07v-3.56Zm3.45-1.37h1.9v4.8c0 1.65-.12 2.45-.5 3.12-.36.64-.86 1.05-1.85 1.42l-1.72-.82c.98-.46 1.42-.8 1.72-1.36.3-.56.4-1.22.4-2.98V9.15Zm0-2.65h1.9v1.8h-1.9V6.5Z" fill="#FFFFFF" />
    </svg>
  ),
  Java: (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 12h9.5v3a4.5 4.5 0 0 1-9 0v-3Z" fill="#5382A1" />
      <path d="M15.5 13h1.5a2 2 0 0 1 0 4h-1.5" stroke="#5382A1" strokeWidth="1.6" />
      <path d="M5 20.5h11.5" stroke="#EA2D2E" strokeWidth="1.8" />
      <path d="M9.5 9.2c-.8-.9.9-1.9.1-2.9M12.5 9.2c-.8-.9.9-1.9.1-2.9" stroke="#EA2D2E" strokeWidth="1.6" />
    </svg>
  ),
  C: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 20.2 7.25v9.5L12 21.5 3.8 16.75v-9.5L12 2.5Z" fill="#283593" />
      <path d="M15.6 9.6a4.4 4.4 0 1 0 0 4.8l-1.7-1a2.4 2.4 0 1 1 0-2.8l1.7-1Z" fill="#FFFFFF" />
    </svg>
  ),
  'C++': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 20.2 7.25v9.5L12 21.5 3.8 16.75v-9.5L12 2.5Z" fill="#00599C" />
      <path d="M11.6 9.6a3.9 3.9 0 1 0 0 4.8l-1.5-.9a2.1 2.1 0 1 1 0-3l1.5-.9Z" fill="#FFFFFF" />
      <path d="M14.2 11.3v1.4h-1.4v1h1.4v1.4h1v-1.4h1.4v-1h-1.4v-1.4h-1Zm3.6 0v1.4h-1.4v1h1.4v1.4h1v-1.4h1.4v-1h-1.4v-1.4h-1Z" fill="#FFFFFF" />
    </svg>
  ),
  MySQL: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#00758F" fill="rgba(0, 117, 143, 0.14)" />
      <path d="M5 6.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" stroke="#00758F" />
      <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="#F29111" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3c-2.6 3.1-4.8 6.3-4.8 10.1 0 3.2 2 5.7 4.4 6.7l.4 2.2.4-2.2c2.4-1 4.4-3.5 4.4-6.7C16.8 9.3 14.6 6.1 12 3Z" fill="#47A248" />
      <path d="M12 4.5v15.2" stroke="#E8F5E9" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  SQLite: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="#0F80CC" />
      <path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.5 13.5 14 17l3.5.5" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Pandas & NumPy': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="3.2" height="16" rx="1" fill="#150458" />
      <rect x="10.4" y="8.5" width="3.2" height="11.5" rx="1" fill="#4DABCF" />
      <rect x="10.4" y="4" width="3.2" height="2.8" rx="1" fill="#FFCA00" />
      <rect x="16.8" y="4" width="3.2" height="16" rx="1" fill="#150458" />
    </svg>
  ),
  Matplotlib: (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5V4.5M4 19.5h15.5" stroke="#11557C" strokeWidth="1.8" />
      <rect x="7" y="13" width="2.8" height="4.5" rx="0.6" fill="#11557C" />
      <rect x="11.5" y="9.5" width="2.8" height="8" rx="0.6" fill="#00A825" />
      <rect x="16" y="6.5" width="2.8" height="11" rx="0.6" fill="#F59E0B" />
    </svg>
  ),
  Seaborn: (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 17.5c2.5 0 3.5-9.5 6.5-9.5s3.5 6.5 5.5 6.5 2.5-4.5 5-4.5" stroke="#4C72B0" strokeWidth="2.1" />
      <path d="M3.5 18.5h17" stroke="#55A868" strokeWidth="1.5" />
      <circle cx="10" cy="8" r="1.7" fill="#55A868" />
      <circle cx="15.5" cy="14.5" r="1.7" fill="#4C72B0" />
    </svg>
  ),
  'Tensorflow & Keras': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3 4 7.6v3.5l5-2.9v11.3l3 1.7V11.8l3 1.7v-3.2L12 8.6V3Z" fill="#FF6F00" />
      <path d="m12 3 8 4.6v3.5l-5-2.9v2.3l2.5 1.4v3.1L15 13.6v6l-3 1.6V3Z" fill="#FFA800" />
    </svg>
  ),
  'Scikit-Learn': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9.5" cy="12" r="5.5" fill="rgba(247, 147, 30, 0.2)" stroke="#F7931E" strokeWidth="1.7" />
      <circle cx="15.5" cy="12" r="4.5" fill="rgba(52, 153, 205, 0.2)" stroke="#3499CD" strokeWidth="1.7" />
      <circle cx="12.5" cy="12" r="1.5" fill="#1A1C1C" />
    </svg>
  ),
  'Regression & Time-Series': (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19h16" stroke="#767777" strokeWidth="1.6" />
      <path d="m4.5 15 4.2-4 4.3 2.5 6.5-7" stroke="#00A825" strokeWidth="2" />
      <circle cx="8.7" cy="11" r="1.5" fill="#1A1C1C" />
      <circle cx="13" cy="13.5" r="1.5" fill="#1A1C1C" />
      <circle cx="19.5" cy="6.5" r="1.7" fill="#00A825" />
    </svg>
  ),
  'Neural Networks / Deep Learning': (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" aria-hidden="true">
      <path d="M6.5 7.5 12 6m-5.5 1.5L12 12m-5.5 4.5L12 12m-5.5 4.5L12 18M12 6l5.5 6M12 12l5.5 0M12 18l5.5-6" stroke="#767777" />
      <circle cx="5.5" cy="7.5" r="1.8" fill="#0EA5E9" />
      <circle cx="5.5" cy="16.5" r="1.8" fill="#0EA5E9" />
      <circle cx="12" cy="6" r="1.8" fill="#00A825" />
      <circle cx="12" cy="12" r="1.8" fill="#00A825" />
      <circle cx="12" cy="18" r="1.8" fill="#00A825" />
      <circle cx="18.5" cy="12" r="2" fill="#1A1C1C" />
    </svg>
  ),
  'Blockchain Fundamentals': (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="6.5" height="6.5" rx="1.5" fill="rgba(2, 132, 199, 0.14)" stroke="#0284C7" />
      <rect x="14.5" y="4" width="6.5" height="6.5" rx="1.5" fill="rgba(0, 168, 37, 0.14)" stroke="#00A825" />
      <rect x="8.75" y="13.5" width="6.5" height="6.5" rx="1.5" fill="rgba(26, 28, 28, 0.08)" stroke="#1A1C1C" />
      <path d="M9.5 7.25h5M7.5 10.5l2.5 3M16.5 10.5l-2.5 3" stroke="#767777" />
    </svg>
  ),
  'Git & GitHub': (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7" cy="6" r="2" fill="#F05032" stroke="#F05032" />
      <circle cx="7" cy="18" r="2" fill="#F05032" stroke="#F05032" />
      <circle cx="17" cy="9" r="2" fill="#1A1C1C" stroke="#1A1C1C" />
      <path d="M7 8v8M7 14c0-3 10-1 10-3" stroke="#F05032" />
    </svg>
  ),
  'VS Code': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17.5 3.5 9.5 11l-4-3-2 1.1 3.8 2.9-3.8 2.9 2 1.1 4-3 8 7.5 3.5-1.7V5.2l-3.5-1.7Zm-.5 4.8v7.4L12.3 12 17 8.3Z" fill="#007ACC" />
    </svg>
  ),
  Antigravity: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#1A1C1C" />
      <path d="M12 6.2 16.8 17.5h-2.3l-1-2.5h-3l-1 2.5H7.2L12 6.2Zm0 4.1-1 2.8h2l-1-2.8Z" fill="#FFFFFF" />
      <circle cx="18" cy="6" r="1.7" fill="#00A825" />
    </svg>
  )
};

const CATEGORY_ICONS = {
  Frontend: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="15" rx="2.5" />
      <path d="M3 8.5h18" />
      <path d="m9.5 12-2 2 2 2M14.5 12l2 2-2 2" stroke="#00A825" />
    </svg>
  ),
  Backend: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
      <path d="M4.5 6v12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" />
      <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" stroke="#00A825" />
    </svg>
  ),
  'AI & Data': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4.5a3.5 3.5 0 0 0-3.5 3.5v.5a3 3 0 0 0-2 5.2A3 3 0 0 0 8.5 19h7a3 3 0 0 0 2-5.3 3 3 0 0 0-2-5.2V8A3.5 3.5 0 0 0 12 4.5Z" />
      <path d="M12 4.5V19" stroke="#00A825" />
    </svg>
  ),
  Tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </svg>
  )
};

export const SkillIcon = ({ name }) => {
  if (ICON_MAP[name]) {
    return ICON_MAP[name];
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#00A825" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

export const CategoryIcon = ({ id, fallback }) => {
  if (CATEGORY_ICONS[id]) {
    return CATEGORY_ICONS[id];
  }
  return fallback || null;
};
