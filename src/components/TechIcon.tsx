import { 
  Cpu, 
  Database, 
  Brain, 
  KeyRound, 
  Layout, 
  Gauge, 
  Code2, 
  Coffee,
  MessageSquare,
  Network,
  Workflow
} from 'lucide-react';

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function TechIcon({ name, size = 14, className = "" }: TechIconProps) {
  const normName = name.trim().toLowerCase().replace(/\.js$/, '');

  // 1. Core Frameworks & Libraries (with exact color branding)
  if (normName.includes('react')) {
    return (
      <svg viewBox="-11.5 -10.23 23 20.46" className={className} width={size} height={size}>
        <circle r="2.05" fill="#00D8FF"/>
        <g stroke="#00D8FF" strokeWidth="1.1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    );
  }

  if (normName.includes('next')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <circle cx="12" cy="12" r="10" fill="currentColor" />
        <path d="M16 16L9.2 7H7.5v10h1.5v-7.3l6.8 7.3h1.2V7h-1.5v9z" fill="white" />
      </svg>
    );
  }

  if (normName.includes('typescript') || normName === 'ts') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <rect width="22" height="22" x="1" y="1" rx="3" fill="#3178C6" />
        <path d="M13.5 15.5h-1v-6h-2.5v-1h6v1h-2.5v6zm4.72-2.14c0 .5-.21.93-.63 1.28-.42.35-.97.52-1.65.52-.52 0-.96-.09-1.34-.27v-1.12c.38.25.79.37 1.22.37.31 0 .56-.07.74-.2a.66.66 0 0 0 .27-.56c0-.18-.06-.33-.18-.44-.12-.11-.34-.22-.66-.33-.49-.16-.86-.36-1.11-.6-.25-.24-.37-.58-.37-1 0-.48.2-.89.6-1.22.4-.33.91-.49 1.53-.49.49 0 .91.09 1.26.26l-.4 1.05c-.32-.17-.67-.25-1.04-.25-.28 0-.5.06-.66.17-.16.11-.24.27-.24.47 0 .15.06.28.18.38.12.1.34.2.66.3.5.16.88.37 1.13.62.25.25.37.59.37 1.03z" fill="white" />
      </svg>
    );
  }

  if (normName.includes('javascript') || normName.includes('es6') || normName === 'js') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <rect width="22" height="22" x="1" y="1" rx="3" fill="#F7DF1E" />
        <path d="M12.2 16.5c-.3.7-.9 1.1-1.8 1.1-.9 0-1.5-.4-1.8-1.2l1.3-.8c.1.3.3.5.5.5.2 0 .3-.1.4-.3.1-.1.1-.3.1-.6v-6h1.5v6c0 .6-.1 1.0-.2 1.3zm5.6.4c-.4.5-1.0.8-1.8.8-.9 0-1.5-.3-1.9-.9l1.3-.8c.1.2.3.4.6.4.2 0 .4-.1.5-.3.1-.1.1-.3.1-.5V14c-.1.3-.3.5-.5.6-.2.1-.5.2-.9.2-.8 0-1.4-.3-1.8-.9-.4-.6-.6-1.4-.6-2.5v-1.2c0-1.1.2-1.9.6-2.5.4-.6 1.0-.9 1.8-.9.4 0 .7.1.9.2.2.1.4.3.5.6V7.6h1.5v7.2c0 .9-.2 1.5-.5 2.1z" fill="black" />
      </svg>
    );
  }

  if (normName === 'tailwind css' || normName === 'tailwind') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.9 2.29 1.63C13.676 10.6 15.111 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.9-2.29-1.63C16.326 6.2 14.891 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.91.23 1.57.9 2.29 1.63C7.676 17.8 9.111 19 12.001 19c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.91-.23-1.57-.9-2.29-1.63C10.326 13.4 8.891 12 6.001 12z" fill="#06B6D4" />
      </svg>
    );
  }

  if (normName === 'node') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#339933">
        <path d="M12 2L4 6.6v9.2L12 22.4l8-4.6v-9.2L12 2zM6 8.3L12 4.9l6 3.4v6.8l-6 3.4-6-3.4V8.3z" />
      </svg>
    );
  }

  if (normName === 'express') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <rect width="22" height="22" x="1" y="1" rx="3" fill="#303030" />
        <text x="12" y="15" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ex</text>
      </svg>
    );
  }

  if (normName.includes('mongodb')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <path d="M12 2c0 0-4.5 4.5-4.5 9.5s3 7.5 4.5 10.5c1.5-3 4.5-5.5 4.5-10.5S12 2 12 2z" fill="#47A248" />
        <path d="M12 2v20c0 0-2-3.5-2-7.5s2-5.5 2-12.5z" fill="#3F8A40" />
      </svg>
    );
  }

  if (normName.includes('mongoose')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#880000" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        <path d="M12 5v14" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (normName.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <path d="M12 2c-3.1 0-2.9 1.35-2.9 1.35l.02 1.4h2.93v.42H7.95S5.2 5.07 5.2 9.17c0 4.1 2.37 3.96 2.37 3.96h1.41V11.2c0-1.8 1.47-3.37 3.28-3.37h2.89s1.33.05 1.33-2.73c0-2.78-2.38-3.1-4.38-3.1z" fill="#3776AB" />
        <path d="M12 22c3.1 0 2.9-1.35 2.9-1.35l-.02-1.4h-2.93v-.42h4.1S18.8 18.93 18.8 14.83c0-4.1-2.37-3.96-2.37-3.96h-1.41v1.93c0 1.8-1.47 3.37-3.28 3.37H8.85s-1.33-.05-1.33 2.73c0 2.78 2.38 3.1 4.38 3.1z" fill="#FFD343" />
        <circle cx="10.25" cy="3.75" r="0.5" fill="white" />
        <circle cx="13.75" cy="20.25" r="0.5" fill="black" />
      </svg>
    );
  }

  if (normName.includes('fastapi')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <path d="M12 2L2 13h9l-1 9 10-11h-9l1-9z" fill="#009688" />
      </svg>
    );
  }

  if (normName.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#2496ED">
        <path d="M13.9 11.2h2.2v2.2h-2.2zm-2.7 0h2.2v2.2h-2.2zm-2.7 0h2.2v2.2H8.5zm-2.7 0h2.2v2.2H5.8zm2.7-2.7h2.2v2.2H8.5zm2.7 0h2.2v2.2h-2.2zm2.7 0h2.2v2.2h-2.2zm-2.7-2.7h2.2v2.2h-2.2z" />
        <path d="M22.3 12.3c-.4-.1-.8.2-.8.6v.5c0 .3-.1.6-.2.9-1 .8-2.6.8-3.6 0H1.2v.3c0 3.2 2.6 5.8 5.8 5.8h9.8c3.2 0 5.8-2.6 5.8-5.8v-.8c0-.6-.1-1.1-.3-1.5z" />
      </svg>
    );
  }

  if (normName.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (normName.includes('git') && !normName.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#F05032" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 15V9a4 4 0 0 0-4-4H9" />
        <line x1="6" y1="9" x2="6" y2="15" />
      </svg>
    );
  }

  if (normName.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#E34F26">
        <path d="M1.5 22L0 2h24l-1.5 20L12 24z" />
        <path d="M12 21.8l7.8-2.1 1.2-15.2H12z" fill="#EF652A" />
        <path d="M12 8.7H7.7l-.3-3H12V3H4.4l.9 8.7H12v-3zm0 6l-.1.1-4.1-1.1-.3-2.9H4.6l.5 5.8 6.9 1.9v-3.8z" fill="white" />
        <path d="M12 8.7V5.7h4.3l-.4 4.5L12 11v-2.3zm0 6v3.8l6.9-1.9.9-9.5H15.5l-.3 3H12v4.6z" fill="#EBEBEB" />
      </svg>
    );
  }

  if (normName.includes('css')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#1572B6">
        <path d="M1.5 22L0 2h24l-1.5 20L12 24z" />
        <path d="M12 22l7.7-2.1 1.2-15.1H3.1l1.2 15.1L12 22z" fill="#29ABE2" />
        <path d="M12 10.5h4.1l-.4 4.5L12 16.1v-5.6zM12 5.5h4.6l-.3 3H12V5.5zm0 13.6l-4.1-1.1-.3-2.8H4.6l.5 5.8 6.9 1.9v-3.8z" fill="white" />
      </svg>
    );
  }

  if (normName.includes('restful') || normName.includes('api') || normName === 'apis') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="8" height="8" rx="2" fill="#E11D48" fillOpacity="0.1" />
        <rect x="14" y="14" width="8" height="8" rx="2" fill="#E11D48" fillOpacity="0.1" />
        <path d="M6 10v4c0 1.1.9 2 2 2h4" />
        <path d="M18 14v-4c0-1.1-.9-2-2-2h-4" />
        <path d="M12 6h2" />
        <path d="M10 18h2" />
      </svg>
    );
  }

  if (normName.includes('fetch')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9-9a9 9 0 0 0-9 9" />
        <path d="M12 3a9 9 0 0 0-9 9h9z" fill="#0EA5E9" fillOpacity="0.15" />
      </svg>
    );
  }

  if (normName.includes('async') || normName.includes('await')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 15 15" />
        <path d="M16 12a4 4 0 0 1-8 0" strokeDasharray="2 2" />
      </svg>
    );
  }

  if (normName.includes('vs code') || normName.includes('vscode') || normName.includes('visual studio code')) {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none">
        <path d="M23.978 5.357a.517.517 0 0 0-.175-.386L20.892 2.062a.513.513 0 0 0-.726.012L10.02 12.05l-5.748-4.96a.518.518 0 0 0-.671-.027L.24 9.544a.514.514 0 0 0-.022.766l6.634 5.75L.218 21.81a.514.514 0 0 0 .022.766l3.36 2.477c.2.148.48.136.671-.027l5.749-4.96 10.146 9.977a.513.513 0 0 0 .726.012l2.91-2.91a.517.517 0 0 0 .175-.385V5.357zm-5.18 11.583l-4.717-3.99 4.717-3.99v7.98z" fill="#007ACC" />
      </svg>
    );
  }

  if (normName === 'java') {
    return <Coffee className={className} size={size} color="#ED8B00" />;
  }

  if (normName === 'spring boot' || normName === 'spring') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#6DB33F">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 3.31 1.61 6.24 4.09 8.09L12 22l5.91-1.91C20.39 18.24 22 15.31 22 12c0-5.52-4.48-10-10-10zm-1.5 15.5l-4-4 1.41-1.41L10.5 14.67l6.59-6.59L18.5 9.5l-8 8z" />
      </svg>
    );
  }

  if (normName === 'telegram api' || normName === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="#26A5E4">
        <path d="M21.9 2.1L2 10.4c-.6.2-.6.9 0 1.1l5.2 2.1 2.2 6.8c.2.6.9.7 1.1.2l2.6-3.8 5.6 4.1c.5.4 1.3 0 1.3-.7l3-15.5c0-.6-.5-1.1-1.1-.9z" />
      </svg>
    );
  }

  if (normName === 'beautifulsoup' || normName === 'beautiful soup') {
    return (
      <svg viewBox="0 0 24 24" className={className} width={size} height={size} fill="none" stroke="#FF7043" strokeWidth="2">
        <path d="M2 12h20c0 4.4-3.6 8-8 8h-4c-4.4 0-8-3.6-8-8z" />
        <path d="M12 2v6" strokeLinecap="round" />
        <path d="M8 3v3" strokeLinecap="round" />
        <path d="M16 3v3" strokeLinecap="round" />
      </svg>
    );
  }

  if (normName === 'sql') {
    return <Database className={className} size={size} color="#00758F" />;
  }

  if (normName === 'jwt') {
    return <KeyRound className={className} size={size} color="#FB8C00" />;
  }

  // 2. Concepts & Core Technologies (using themed Lucide Icons)
  if (normName === 'machine learning') {
    return <Brain className={className} size={size} color="#A78BFA" />;
  }

  if (normName === 'nlp') {
    return <MessageSquare className={className} size={size} color="#8E24AA" />;
  }

  if (normName === 'vector similarity') {
    return <Network className={className} size={size} color="#00C853" />;
  }

  if (normName === 'ui-ux') {
    return <Layout className={className} size={size} color="#EC4899" />;
  }

  if (normName === 'performance') {
    return <Gauge className={className} size={size} color="#F59E0B" />;
  }

  if (normName === 'oop principles') {
    return <Cpu className={className} size={size} color="#10B981" />;
  }

  if (normName === 'jdbc') {
    return <Workflow className={className} size={size} color="#3B82F6" />;
  }

  // Default fallback icon for generic/unmatched chips
  return <Code2 className={className} size={size} />;
}
