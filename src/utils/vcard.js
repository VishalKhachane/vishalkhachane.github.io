import { portfolioData } from '../data/portfolioData';

/**
 * Generates and downloads a vCard (.vcf) file for saving contact details directly to a device.
 */
export const downloadVCard = () => {
  const { personalInfo } = portfolioData;
  const cleanPhone = personalInfo.phone.replace(/[^+\d]/g, '');

  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${personalInfo.name}`,
    'N:Khachane;Vishal;;;',
    `TITLE:${personalInfo.role}`,
    'ORG:Fujitsu',
    `TEL;TYPE=CELL,VOICE:${cleanPhone}`,
    `EMAIL;TYPE=INTERNET,PREF:${personalInfo.email}`,
    'URL:https://vishalkhachane.github.io',
    `ADR;TYPE=HOME:;;${personalInfo.location};;;;`,
    `NOTE:${personalInfo.role} | LinkedIn: ${personalInfo.socials.linkedin}`,
    'END:VCARD',
  ];

  const blob = new Blob([vcardLines.join('\r\n')], {
    type: 'text/vcard;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${personalInfo.name.replace(/\s+/g, '_')}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
