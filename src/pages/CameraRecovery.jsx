import React from 'react';
import { Camera } from 'lucide-react';
import RecoveryPageTemplate from '../components/recovery/RecoveryPageTemplate';

export default function CameraRecovery() {
  return (
    <RecoveryPageTemplate
      title="Camera Data Recovery"
      titleAr="استرداد بيانات الكاميرا"
      subtitle="Photo and video recovery from digital cameras"
      subtitleAr="استرداد الصور والفيديو من الكاميرات الرقمية"
      icon={Camera}
      color="orange"
      symptoms={[
        'Card error displayed on camera',
        'Photos not showing after shooting',
        'Camera freezing during transfer',
        'Accidental deletion of photos',
        'Card formatted by mistake',
        'Corrupted image files',
        'Camera not reading card',
        'RAW files not opening'
      ]}
      causes={[
        'Memory card failure',
        'Accidental deletion',
        'Card formatting',
        'Card removal during writing',
        'Battery death during capture',
        'Camera malfunction',
        'Water damage',
        'Corrupted file system'
      ]}
      process={[
        'Assess memory card condition',
        'Create sector-level image',
        'Scan for photo/video signatures',
        'Recover RAW and JPEG files',
        'Repair corrupted images if possible',
        'Recover video files',
        'Verify image quality',
        'Transfer to new media'
      ]}
      brands={[
        'Canon', 'Nikon', 'Sony', 'Fujifilm', 'Panasonic',
        'Olympus', 'Leica', 'Pentax', 'GoPro', 'DJI',
        'Hasselblad', 'Phase One', 'Blackmagic', 'RED'
      ]}
      doList={[
        'Stop using the card immediately',
        'Remove card from camera',
        'Note file formats used (RAW, JPEG)',
        'Keep card safe and dry',
        'Bring the camera if card works in it'
      ]}
      dontList={[
        'Do not take more photos',
        'Avoid formatting the card',
        'Do not use recovery software repeatedly',
        'Avoid cleaning card contacts roughly'
      ]}
    />
  );
}