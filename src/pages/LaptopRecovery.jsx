import React from 'react';
import { Laptop } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function LaptopRecovery() {
  return (
    <RecoveryPageTemplate
      title="Laptop & Desktop Recovery"
      titleAr="استرداد اللابتوب والكمبيوتر"
      subtitle="Complete recovery solutions for all laptop and desktop brands"
      subtitleAr="حلول استرداد كاملة لجميع ماركات اللابتوب والكمبيوتر"
      icon={Laptop}
      color="blue"
      symptoms={[
        'Computer not booting or shows black screen',
        'Blue screen errors (BSOD)',
        'Operating system not found message',
        'Clicking sounds from hard drive',
        'Extremely slow performance',
        'Files and folders inaccessible',
        'System crashes frequently',
        'Partition not recognized'
      ]}
      causes={[
        'Hard drive or SSD failure',
        'Operating system corruption',
        'Virus or malware attack',
        'Physical damage from drops',
        'Power surge damage',
        'Overheating damage',
        'Accidental deletion or formatting',
        'Failed Windows update'
      ]}
      process={[
        'Remove storage drive safely',
        'Connect to recovery workstation',
        'Create forensic image of drive',
        'Diagnose type of failure',
        'Perform appropriate recovery method',
        'Recover and verify files',
        'Transfer to new storage media'
      ]}
      brands={[
        'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'MSI',
        'Toshiba', 'Samsung', 'Microsoft Surface', 'Razer',
        'Alienware', 'ThinkPad', 'Gigabyte', 'Custom PCs'
      ]}
      doList={[
        'Power off immediately if you hear clicking',
        'Note any error messages',
        'Keep the device in current state',
        'Bring the charger and accessories'
      ]}
      dontList={[
        'Do not keep trying to boot',
        'Avoid running repair utilities',
        'Do not open the laptop yourself',
        'Avoid extreme temperatures'
      ]}
    />
  );
}