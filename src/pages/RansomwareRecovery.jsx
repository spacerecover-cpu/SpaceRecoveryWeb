import React from 'react';
import { AlertTriangle } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function RansomwareRecovery() {
  return (
    <RecoveryPageTemplate
      title="Ransomware Data Recovery"
      titleAr="استرداد بيانات برامج الفدية"
      subtitle="Expert decryption and recovery from ransomware attacks"
      subtitleAr="فك التشفير والاسترداد المتخصص من هجمات برامج الفدية"
      icon={AlertTriangle}
      color="red"
      symptoms={[
        'Files encrypted with strange extensions (.locked, .encrypted, etc.)',
        'Ransom note files appearing on desktop or folders',
        'Unable to open documents, photos, or databases',
        'System extremely slow or unresponsive',
        'Wallpaper changed to ransom message',
        'Antivirus disabled or blocked',
        'Files renamed with random characters',
        'Network drives also affected'
      ]}
      causes={[
        'Phishing email with malicious attachment',
        'Visiting compromised websites',
        'Downloading infected software',
        'Remote Desktop Protocol (RDP) vulnerabilities',
        'Unpatched software vulnerabilities',
        'USB drives from untrusted sources',
        'Network propagation from infected systems',
        'Social engineering attacks',
        'Supply chain compromises',
        'Insider threats'
      ]}
      process={[
        'Immediate system isolation to prevent spread',
        'Identify the specific ransomware variant',
        'Check for available decryption tools',
        'Forensic imaging of affected systems',
        'Attempt decryption using known tools',
        'Shadow copy and backup recovery attempts',
        'File carving from unencrypted sectors',
        'Database and email recovery from fragments',
        'System cleaning and security hardening'
      ]}
      brands={[
        'All Windows Systems', 'macOS Devices', 'Linux Servers',
        'NAS Devices', 'Virtual Machines', 'Cloud Storage',
        'Network Shares', 'Backup Systems', 'Database Servers'
      ]}
      doList={[
        'Disconnect from network immediately',
        'Do not shut down - hibernate instead if possible',
        'Document the ransom note and file extensions',
        'Contact professionals immediately',
        'Preserve all evidence for investigation',
        'Report to authorities (police/CERT)',
        'Check for backup copies on offline storage'
      ]}
      dontList={[
        'Do not pay the ransom (no guarantee of decryption)',
        'Do not delete encrypted files or ransom notes',
        'Avoid running anti-malware that may delete evidence',
        'Do not format or reinstall without imaging first',
        'Avoid connecting other devices to infected network',
        'Do not attempt to decrypt without professional help'
      ]}
    />
  );
}