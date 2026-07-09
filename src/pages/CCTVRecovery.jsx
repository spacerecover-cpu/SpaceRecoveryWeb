import React from 'react';
import { Video } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function CCTVRecovery() {
  return (
    <RecoveryPageTemplate
      title="CCTV / DVR Data Recovery"
      titleAr="استرداد بيانات CCTV / DVR"
      subtitle="Security footage recovery from surveillance systems"
      subtitleAr="استرداد لقطات الأمان من أنظمة المراقبة"
      icon={Video}
      color="red"
      symptoms={[
        'DVR not playing recorded footage',
        'Hard drive failure in NVR/DVR',
        'Corrupted video files',
        'Missing time periods in recordings',
        'System not detecting hard drive',
        'Overwritten footage needed',
        'System crashes during playback',
        'Cannot export recordings'
      ]}
      causes={[
        'Hard drive failure from 24/7 operation',
        'Power surge damage',
        'Overheating from poor ventilation',
        'File system corruption',
        'Accidental format or deletion',
        'DVR firmware issues',
        'Physical damage to system',
        'Malware or hacking'
      ]}
      process={[
        'Extract hard drive from DVR/NVR system',
        'Create forensic image',
        'Analyze proprietary file system',
        'Recover video fragments',
        'Reconstruct video timeline',
        'Convert to standard video format',
        'Export specific time ranges',
        'Provide footage with timestamps'
      ]}
      brands={[
        'Hikvision', 'Dahua', 'Swann', 'Lorex', 'Samsung',
        'Honeywell', 'Bosch', 'Axis', 'Avigilon', 'Hanwha',
        'CP Plus', 'Uniview', 'TVT', 'Geovision'
      ]}
      doList={[
        'Stop recording immediately if possible',
        'Note the specific date/time needed',
        'Power down the system safely',
        'Bring the entire DVR unit if possible',
        'Document the system brand and model'
      ]}
      dontList={[
        'Do not continue recording over needed footage',
        'Avoid factory resetting the DVR',
        'Do not format the hard drive',
        'Avoid DIY hard drive removal'
      ]}
    />
  );
}