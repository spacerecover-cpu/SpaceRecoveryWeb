import React from 'react';
import { Database } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function NASRecovery() {
  return (
    <RecoveryPageTemplate
      title="NAS Data Recovery"
      titleAr="استرداد بيانات NAS"
      subtitle="Network attached storage recovery for Synology, QNAP, and more"
      subtitleAr="استرداد التخزين المتصل بالشبكة لـ Synology و QNAP والمزيد"
      icon={Database}
      color="green"
      symptoms={[
        'NAS device not accessible on network',
        'RAID degraded or failed status',
        'Volume or share not mounting',
        'Drives showing as failed',
        'Data corruption on shared folders',
        'NAS unresponsive or not booting',
        'Firmware update failure',
        'Multiple drive failure alerts'
      ]}
      causes={[
        'Multiple drive failures',
        'RAID misconfiguration',
        'Firmware bugs or corruption',
        'Power surge damage',
        'Overheating',
        'File system corruption',
        'Accidental volume deletion',
        'Ransomware attack'
      ]}
      process={[
        'Document NAS configuration and drive positions',
        'Remove drives maintaining order',
        'Image each drive individually',
        'Identify RAID parameters',
        'Reconstruct virtual RAID',
        'Repair file system if needed',
        'Extract and verify data',
        'Transfer to client media'
      ]}
      brands={[
        'Synology', 'QNAP', 'Western Digital My Cloud', 'Buffalo',
        'Netgear ReadyNAS', 'Asustor', 'TerraMaster', 'Drobo',
        'Seagate IronWolf NAS', 'Thecus', 'D-Link'
      ]}
      doList={[
        'Note drive positions before removal',
        'Label each drive clearly',
        'Power down properly',
        'Bring all drives together',
        'Document error messages'
      ]}
      dontList={[
        'Do not attempt rebuild on degraded array',
        'Avoid swapping drive positions',
        'Do not initialize the volume',
        'Avoid factory reset'
      ]}
    />
  );
}