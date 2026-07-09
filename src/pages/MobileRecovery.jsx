import React from 'react';
import { Smartphone } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function MobileRecovery() {
  return (
    <RecoveryPageTemplate
      title="Mobile Phone Data Recovery"
      titleAr="استرداد بيانات الهاتف المحمول"
      subtitle="Data recovery from Android and iOS devices"
      subtitleAr="استرداد البيانات من أجهزة Android و iOS"
      icon={Smartphone}
      color="purple"
      symptoms={[
        'Phone not turning on',
        'Stuck on boot logo',
        'Water damage indicators',
        'Cracked or damaged screen preventing access',
        'Phone locked and forgotten password',
        'Accidental data deletion',
        'Factory reset performed accidentally',
        'Phone not recognized by computer'
      ]}
      causes={[
        'Physical damage (drop, crush)',
        'Water or liquid damage',
        'Software corruption or failed update',
        'Battery failure',
        'Charging port damage',
        'Motherboard component failure',
        'Accidental deletion',
        'Malware or virus',
        'Factory reset',
        'Screen damage'
      ]}
      process={[
        'Initial device assessment and damage evaluation',
        'Hardware repair if needed (screen, charging port)',
        'Bypass security locks using specialized methods',
        'Direct chip reading using JTAG/ISP/Chip-off',
        'Data extraction using forensic tools',
        'Deleted file recovery',
        'Database reconstruction for messages/contacts',
        'Media file recovery and repair',
        'Data transfer and organization'
      ]}
      brands={[
        'Apple iPhone', 'Samsung Galaxy', 'Google Pixel', 'OnePlus',
        'Huawei', 'Xiaomi', 'OPPO', 'Vivo', 'Sony Xperia',
        'LG', 'Motorola', 'Nokia', 'Realme', 'Redmi'
      ]}
      doList={[
        'Turn off the phone if water damaged',
        'Keep the phone charged if possible',
        'Note your device model and iOS/Android version',
        'Bring all accessories (charger, SIM card)',
        'Provide any known passwords or PINs',
        'Keep the phone in a dry environment'
      ]}
      dontList={[
        'Do not try to charge a water-damaged phone',
        'Avoid DIY repair attempts',
        'Do not factory reset the device',
        'Avoid using rice for drying (myth)',
        'Do not shake water-damaged phones',
        'Avoid third-party unlock services online'
      ]}
    />
  );
}