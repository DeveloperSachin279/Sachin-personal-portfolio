import { PROFILE } from '../data/portfolio';

export function scrollToSection(href: string) {
  const targetId = href.startsWith('#') ? href : `#${href}`;
  const element = document.querySelector(targetId);
  if (!element) return;

  const offset = 84;
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(0, offsetPosition),
    behavior: 'smooth',
  });
}

export function downloadResume() {
  const link = document.createElement('a');
  link.href = PROFILE.resumePath;
  link.download = 'Sachin_Lodhi_Resume.pdf';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

