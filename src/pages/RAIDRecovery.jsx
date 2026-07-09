import React from 'react';
import { Server } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function RAIDRecovery() {
  return (
    <RecoveryPageTemplate
      title="RAID Server Recovery"
      titleAr="استرداد خادم RAID"
      subtitle="Enterprise RAID array recovery including RAID 0, 1, 5, 6, 10 and complex configurations"
      subtitleAr="استرداد مصفوفة RAID المؤسسية بما في ذلك RAID 0 و 1 و 5 و 6 و 10 والتكوينات المعقدة"
      icon={Server}
      color="green"
      symptoms={[
        'RAID controller error messages',
        'Multiple drive failures indicated',
        'Array marked as degraded or failed',
        'Server will not boot from RAID array',
        'Data inaccessible despite drives spinning',
        'RAID rebuild failure or stuck',
        'Corrupted or missing volumes',
        'Slow array performance with errors'
      ]}
      causes={[
        'Multiple simultaneous drive failures',
        'RAID controller malfunction',
        'Incorrect RAID rebuild procedure',
        'Power surge affecting multiple drives',
        'Firmware bugs or corruption',
        'Human error in array management',
        'Wrong drive replacement during rebuild',
        'Software RAID configuration corruption',
        'Natural drive failure cascade',
        'Environmental factors (heat, humidity)'
      ]}
      process={[
        'Document RAID configuration, controller model, and drive positions',
        'Create sector-by-sector images of all member drives',
        'Analyze RAID parameters: stripe size, rotation, parity',
        'Virtual RAID reconstruction using professional tools',
        'Rebuild array using correct parameters and drive order',
        'File system analysis and repair if needed',
        'Data extraction and verification',
        'Test data integrity and completeness',
        'Transfer recovered data to new storage system'
      ]}
      brands={[
        'Dell PowerEdge', 'HP ProLiant', 'Lenovo ThinkSystem', 
        'IBM System x', 'Cisco UCS', 'Supermicro',
        'LSI/Broadcom', 'Adaptec', 'Areca', 'Promise',
        'Synology', 'QNAP', 'Buffalo TeraStation', 'Netgear ReadyNAS'
      ]}
      doList={[
        'Document the exact drive positions before removal',
        'Label each drive with its slot number',
        'Record any error messages and LED status',
        'Power down the system properly',
        'Keep all drives together, do not separate',
        'Note the RAID configuration if known'
      ]}
      dontList={[
        'Do not attempt rebuild without professional guidance',
        'Avoid swapping drives between slots',
        'Do not initialize or format the array',
        'Avoid running CHKDSK or fsck on the array',
        'Do not replace drives during a degraded state without backup',
        'Avoid forcing online of failed drives'
      ]}
    />
  );
}