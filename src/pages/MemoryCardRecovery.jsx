import React from 'react';
import { CreditCard } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function MemoryCardRecovery() {
  return (
    <RecoveryPageTemplate
      title="Memory Card Data Recovery"
      titleAr="استرداد بيانات بطاقة الذاكرة"
      subtitle="Recovery from SD cards, microSD, CF cards and all flash memory types"
      subtitleAr="الاسترداد من بطاقات SD و microSD و CF وجميع أنواع ذاكرة الفلاش"
      icon={CreditCard}
      color="orange"
      symptoms={[
        'Card not recognized by devices or readers',
        'Photos or files showing as corrupted',
        'Card asking to be formatted',
        'Incorrect capacity displayed',
        'Read/write errors',
        'Card locked or write-protected unexpectedly',
        'Partial file recovery only',
        'Card shows empty despite having data'
      ]}
      causes={[
        'Physical damage or bent pins',
        'Water or liquid exposure',
        'File system corruption',
        'Improper ejection from device',
        'Virus or malware infection',
        'Counterfeit low-quality cards',
        'Excessive read/write cycles',
        'Power interruption during write',
        'Controller chip failure',
        'Manufacturing defects'
      ]}
      process={[
        'Physical inspection and initial diagnostic',
        'Attempt standard logical recovery if card is accessible',
        'For unrecognized cards: Monolithic chip-off recovery',
        'Direct NAND reading for severe damage',
        'Raw data reconstruction and file carving',
        'Photo/video recovery and repair',
        'File system reconstruction',
        'Data transfer to new reliable media'
      ]}
      brands={[
        'SanDisk', 'Samsung', 'Lexar', 'Kingston', 'Sony',
        'Transcend', 'PNY', 'Toshiba', 'Panasonic', 'Hama',
        'Verbatim', 'Delkin', 'Kodak', 'Fujifilm'
      ]}
      doList={[
        'Stop using the card immediately',
        'Keep the card in a safe, dry place',
        'Note what device the card was used in',
        'Bring the card in its current state',
        'Provide information about the data (photos, videos, etc.)',
        'Try a different card reader before assuming failure'
      ]}
      dontList={[
        'Do not format the card',
        'Avoid multiple recovery attempts with different software',
        'Do not write new data to the card',
        'Avoid bending or applying pressure',
        'Do not attempt to clean contacts aggressively',
        'Avoid exposing to extreme temperatures'
      ]}
    />
  );
}