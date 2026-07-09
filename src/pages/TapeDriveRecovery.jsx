import React from 'react';
import { Disc } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function TapeDriveRecovery() {
  return (
    <RecoveryPageTemplate
      title="CD/DVD/Tape Drive Recovery"
      titleAr="استرداد CD/DVD/شريط التخزين"
      subtitle="Recovery from optical media and tape backup systems"
      subtitleAr="الاسترداد من الوسائط الضوئية وأنظمة النسخ الاحتياطي الشريطية"
      icon={Disc}
      color="purple"
      symptoms={[
        'Disc not reading or recognized',
        'Scratched or damaged disc surface',
        'Tape read errors',
        'Partial data readable',
        'Drive making unusual sounds',
        'Old media degradation',
        'Tape broken or damaged',
        'Cannot restore from backup tape'
      ]}
      causes={[
        'Physical scratches on disc',
        'Disc delamination or rot',
        'Tape wear or stretching',
        'Head misalignment on tape drive',
        'Environmental damage',
        'Age-related degradation',
        'Improper storage',
        'Manufacturing defects'
      ]}
      process={[
        'Assess physical media condition',
        'Clean and repair disc surface if needed',
        'Use specialized drives for reading',
        'Multiple read passes for error recovery',
        'Reconstruct data from partial reads',
        'Convert to modern format',
        'Verify data integrity',
        'Transfer to current storage media'
      ]}
      brands={[
        'LTO Tapes', 'DLT', 'DAT/DDS', 'AIT',
        'CD-R/RW', 'DVD-R/RW/RAM', 'Blu-ray',
        'Verbatim', 'Sony', 'HP', 'IBM', 'Quantum'
      ]}
      doList={[
        'Handle discs by edges only',
        'Store tapes in cool, dry environment',
        'Bring the original drive if possible',
        'Note the backup software used',
        'Keep media in protective cases'
      ]}
      dontList={[
        'Do not try to clean discs with rough materials',
        'Avoid rewinding damaged tapes',
        'Do not store in extreme temperatures',
        'Avoid touching disc surface'
      ]}
    />
  );
}