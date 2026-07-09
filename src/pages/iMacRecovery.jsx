import React from 'react';
import { Monitor } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function iMacRecovery() {
  return (
    <RecoveryPageTemplate
      title="iMac / MacBook Data Recovery"
      titleAr="استرداد بيانات iMac / MacBook"
      subtitle="Apple device recovery including T2 chip, Fusion drives, and APFS"
      subtitleAr="استرداد أجهزة Apple بما في ذلك شريحة T2 و Fusion drives و APFS"
      icon={Monitor}
      color="blue"
      symptoms={[
        'Mac not booting or showing folder with question mark',
        'Spinning beach ball and unresponsive system',
        'FileVault encrypted drive not unlocking',
        'T2 chip security issues',
        'Fusion drive degradation',
        'SSD failure on newer MacBooks',
        'Liquid damage to logic board',
        'Time Machine backup corruption'
      ]}
      causes={[
        'SSD or Fusion drive failure',
        'T2 chip malfunction',
        'FileVault encryption issues',
        'macOS update failure',
        'Liquid damage to components',
        'Logic board failure',
        'Power surge damage',
        'Physical drop damage',
        'APFS file system corruption',
        'Thermal damage to components'
      ]}
      process={[
        'Apple device diagnostic assessment',
        'T2 chip bypass procedures if applicable',
        'FileVault decryption recovery',
        'SSD removal and direct reading',
        'Fusion drive separation and recovery',
        'Logic board component repair if needed',
        'APFS file system reconstruction',
        'Data extraction and verification',
        'Time Machine backup recovery if needed'
      ]}
      brands={[
        'iMac (all generations)', 'MacBook Pro', 'MacBook Air',
        'Mac Mini', 'Mac Pro', 'Mac Studio',
        'Apple SSD', 'Fusion Drive', 'T2 Chip Macs', 'M1/M2 Macs'
      ]}
      doList={[
        'Note your macOS version',
        'Bring your Apple ID credentials',
        'Provide FileVault recovery key if available',
        'Bring the original charger',
        'Document any error messages or symbols',
        'Note if the Mac has T2/M1/M2 chip'
      ]}
      dontList={[
        'Do not attempt to reinstall macOS',
        'Avoid using Disk Utility to repair',
        'Do not reset NVRAM/PRAM on failing drives',
        'Avoid multiple boot attempts',
        'Do not erase FileVault if locked out',
        'Avoid DIY logic board repairs'
      ]}
    />
  );
}