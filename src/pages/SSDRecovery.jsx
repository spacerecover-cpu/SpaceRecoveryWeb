import React from 'react';
import { Cpu } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function SSDRecovery() {
  return (
    <RecoveryPageTemplate
      title="SSD Data Recovery"
      titleAr="استرداد بيانات SSD"
      subtitle="Specialized recovery from NAND flash-based solid state drives"
      subtitleAr="استرداد متخصص من محركات الأقراص ذات الحالة الصلبة المعتمدة على NAND"
      icon={Cpu}
      color="purple"
      symptoms={[
        'SSD not detected by computer or BIOS',
        'Drive appears with wrong capacity (shows 8MB or 0 bytes)',
        'Extremely slow read/write performance',
        'Frequent disconnections or drive disappearing',
        'Read-only mode activation',
        'SMART errors or warnings',
        'Boot failures from SSD system drive',
        'Corrupted or inaccessible files'
      ]}
      causes={[
        'Controller chip failure',
        'NAND flash chip degradation or wear-out',
        'Firmware corruption or bugs',
        'Power loss during write operations',
        'Encryption key loss or corruption',
        'Bad block accumulation beyond threshold',
        'TRIM command issues',
        'Electrical damage or surge',
        'Physical damage to memory chips',
        'Manufacturing defects'
      ]}
      process={[
        'Non-invasive diagnostic to assess drive condition',
        'Identify controller type and NAND configuration',
        'For controller failures: Direct NAND chip reading using specialized equipment',
        'For firmware issues: Repair using vendor-specific tools',
        'NAND chip removal and reading in case of severe damage',
        'Data reconstruction from raw NAND dumps',
        'XOR pattern and ECC error correction',
        'File system reconstruction and data extraction',
        'Verification and integrity checking'
      ]}
      brands={[
        'Samsung', 'Intel', 'Crucial', 'SanDisk', 'Western Digital',
        'Kingston', 'Seagate', 'SK Hynix', 'Toshiba', 'Micron',
        'Apple', 'ADATA', 'Transcend', 'PNY', 'Corsair', 'Plextor'
      ]}
      doList={[
        'Stop using the drive immediately',
        'Document the exact symptoms and error messages',
        'Keep the SSD in its original state',
        'Note the SSD model and capacity',
        'Bring to professionals experienced with SSD recovery',
        'Provide any encryption passwords if applicable'
      ]}
      dontList={[
        'Do not attempt firmware updates on failing drives',
        'Avoid using standard recovery software repeatedly',
        'Do not enable TRIM on failing drives',
        'Avoid Secure Erase commands',
        'Do not attempt to open or disassemble the SSD',
        'Avoid exposing to heat or cold extremes'
      ]}
    />
  );
}