import {
  LayoutDashboard, BarChart3, Search, Activity, FileText, Target,
  BookOpen, Compass, HelpCircle, Download, Megaphone,
  HardDrive, Shield, Database, ArrowRightLeft, Trash2, Lock, Settings,
  Cpu, Server, Smartphone, Apple, Laptop, Save, Camera, Video,
  Tag, AlertTriangle, FolderOpen, Images, Film, Palette, Shapes,
  Star, MessageSquare, Briefcase, Trophy, MessageCircle, MessagesSquare,
  Link2, Code2, Tags, Network, Mail, Share2,
  Globe, Type, CheckCheck, Users, UserCog, KeyRound, ScrollText,
  Settings2, Phone, Clock, PanelTop, PanelBottom, LayoutGrid, MousePointerClick,
  ShieldCheck, LogIn, Hammer, Upload, Wand2, Unlink, Zap,
} from 'lucide-react';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const services = [
  { key: 'data-recovery', label: 'Data Recovery', icon: HardDrive },
  { key: 'digital-forensics', label: 'Digital Forensics', icon: Shield },
  { key: 'data-backup', label: 'Data Backup', icon: Database },
  { key: 'data-transfer', label: 'Data Transfer', icon: ArrowRightLeft },
  { key: 'data-destruction', label: 'Data Destruction', icon: Trash2 },
  { key: 'cyber-security', label: 'Cyber Security', icon: Lock },
  { key: 'it-services', label: 'IT Services', icon: Settings },
];

const devices = [
  { key: 'hdd', label: 'Hard Drives', icon: HardDrive },
  { key: 'ssd', label: 'SSD', icon: Cpu },
  { key: 'server', label: 'Server', icon: Server },
  { key: 'raid', label: 'RAID', icon: Database },
  { key: 'nas', label: 'NAS', icon: Server },
  { key: 'apple', label: 'Apple', icon: Apple },
  { key: 'macbook', label: 'MacBook', icon: Laptop },
  { key: 'iphone', label: 'iPhone', icon: Smartphone },
  { key: 'android', label: 'Android', icon: Smartphone },
  { key: 'usb', label: 'USB', icon: Save },
  { key: 'memory-card', label: 'Memory Card', icon: Save },
  { key: 'cctv-dvr', label: 'CCTV DVR', icon: Video },
  { key: 'cctv-nvr', label: 'CCTV NVR', icon: Video },
  { key: 'laptop', label: 'Laptop', icon: Laptop },
  { key: 'desktop', label: 'Desktop', icon: Server },
  { key: 'virtual-machine', label: 'Virtual Machine', icon: Database },
  { key: 'tape', label: 'Tape', icon: Save },
  { key: 'cd-dvd', label: 'CD / DVD', icon: Save },
];

const brandNames = ['Western Digital', 'Seagate', 'Samsung', 'Kingston', 'SanDisk', 'Toshiba', 'Hitachi', 'HGST', 'Apple', 'Dell', 'HP', 'ASUS', 'Lenovo', 'Intel', 'Micron', 'Kioxia', 'Synology', 'QNAP', 'Hikvision', 'Dahua'];

const problemNames = ['Clicking Drive', 'Not Detected', 'Deleted', 'Formatted', 'Water Damage', 'Fire Damage', 'Head Crash', 'Firmware Failure', 'PCB Damage', 'BitLocker', 'Ransomware', 'Bad Sectors', 'No Power', 'Slow Drive', 'Blue Screen'];

export const navGroups = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    items: [
      { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Business Analytics',
    icon: BarChart3,
    items: [
      { label: 'Website Analytics', path: '/admin/analytics', icon: BarChart3 },
      { label: 'Search Performance', path: '/admin/analytics', icon: Search },
      { label: 'User Behaviour', path: '/admin/analytics', icon: Activity },
      { label: 'Page Performance', path: '/admin/analytics', icon: FileText },
      { label: 'Conversion Tracking', path: '/admin/analytics', icon: Target },
    ],
  },
  {
    label: 'Content Management',
    icon: FileText,
    items: [
      { label: 'Pages', path: '/admin/module/pages', icon: FileText },
      { label: 'Knowledge Center', path: '/admin/blog', icon: BookOpen },
      { label: 'Recovery Guides', path: '/admin/guides', icon: Compass },
      { label: 'FAQ Manager', path: '/admin/faq', icon: HelpCircle },
      { label: 'Downloads & Resources', path: '/admin/downloads', icon: Download },
      { label: 'Announcements', path: '/admin/module/announcements', icon: Megaphone },
    ],
  },
  {
    label: 'Services',
    icon: HardDrive,
    items: services.map(s => ({ label: s.label, path: `/admin/module/services-${s.key}`, icon: s.icon })),
  },
  {
    label: 'Device Library',
    icon: Cpu,
    items: devices.map(d => ({ label: d.label, path: `/admin/module/devices-${d.key}`, icon: d.icon })),
  },
  {
    label: 'Brand Library',
    icon: Tag,
    items: brandNames.map(b => ({ label: b, path: `/admin/module/brands-${slug(b)}`, icon: Tag })),
  },
  {
    label: 'Problem Library',
    icon: AlertTriangle,
    items: problemNames.map(p => ({ label: p, path: `/admin/module/problems-${slug(p)}`, icon: AlertTriangle })),
  },
  {
    label: 'Digital Asset Manager',
    icon: FolderOpen,
    items: [
      { label: 'Digital Asset Manager', path: '/admin/digital-assets', icon: FolderOpen },
    ],
  },
  {
    label: 'Customer Engagement',
    icon: Star,
    items: [
      { label: 'Reviews', path: '/admin/reviews', icon: Star },
      { label: 'Testimonials', path: '/admin/module/testimonials', icon: MessageSquare },
      { label: 'Case Studies', path: '/admin/module/case-studies', icon: Briefcase },
      { label: 'Success Stories', path: '/admin/module/success-stories', icon: Trophy },
      { label: 'Contact Enquiries', path: '/admin/reviews', icon: MessageSquare },
      { label: 'WhatsApp Leads', path: '/admin/module/whatsapp-leads', icon: MessageCircle },
      { label: 'Live Chat', path: '/admin/module/live-chat', icon: MessagesSquare },
    ],
  },
  {
    label: 'Marketing & SEO',
    icon: Search,
    items: [
      { label: 'SEO Manager', path: '/admin/seo', icon: Search },
      { label: 'Redirect Manager', path: '/admin/module/redirects', icon: Link2 },
      { label: 'Schema Manager', path: '/admin/module/schema', icon: Code2 },
      { label: 'Meta Tags', path: '/admin/module/meta-tags', icon: Tags },
      { label: 'Sitemap', path: '/admin/module/sitemap', icon: Network },
      { label: 'Robots.txt', path: '/admin/module/robots', icon: FileText },
      { label: 'Social Media', path: '/admin/module/social-media', icon: Share2 },
      { label: 'Email Templates', path: '/admin/module/email-templates', icon: Mail },
    ],
  },
  {
    label: 'Localization',
    icon: Globe,
    items: [
      { label: 'Languages', path: '/admin/language', icon: Globe },
      { label: 'English', path: '/admin/module/lang-en', icon: Type },
      { label: 'Arabic', path: '/admin/module/lang-ar', icon: Type },
      { label: 'Translation Status', path: '/admin/module/translation-status', icon: CheckCheck },
    ],
  },
  {
    label: 'User Management',
    icon: Users,
    items: [
      { label: 'Users', path: '/admin/users', icon: Users },
      { label: 'Roles', path: '/admin/module/roles', icon: UserCog },
      { label: 'Permissions', path: '/admin/module/permissions', icon: KeyRound },
      { label: 'Activity Logs', path: '/admin/module/activity-logs', icon: ScrollText },
    ],
  },
  {
    label: 'Website Settings',
    icon: Settings2,
    items: [
      { label: 'General Settings', path: '/admin/module/general-settings', icon: Settings2 },
      { label: 'Contact Details', path: '/admin/module/contact-details', icon: Phone },
      { label: 'Business Hours', path: '/admin/module/business-hours', icon: Clock },
      { label: 'Social Media', path: '/admin/module/social-settings', icon: Share2 },
      { label: 'Branding', path: '/admin/module/branding', icon: Palette },
      { label: 'Header', path: '/admin/module/header', icon: PanelTop },
      { label: 'Footer', path: '/admin/module/footer', icon: PanelBottom },
      { label: 'Homepage Sections', path: '/admin/module/homepage-sections', icon: LayoutGrid },
      { label: 'CTA Buttons', path: '/admin/module/cta-buttons', icon: MousePointerClick },
    ],
  },
  {
    label: 'Security',
    icon: ShieldCheck,
    items: [
      { label: 'Audit Logs', path: '/admin/module/audit-logs', icon: ScrollText },
      { label: 'Login History', path: '/admin/module/login-history', icon: LogIn },
      { label: 'API Keys', path: '/admin/module/api-keys', icon: KeyRound },
      { label: 'Backups', path: '/admin/module/backups', icon: Save },
      { label: 'System Health', path: '/admin/module/system-health', icon: Activity },
    ],
  },
  {
    label: 'Developer Tools',
    icon: Hammer,
    items: [
      { label: 'Bulk Import', path: '/admin/module/bulk-import', icon: Upload },
      { label: 'Bulk Export', path: '/admin/module/bulk-export', icon: Download },
      { label: 'AI Content Generator', path: '/admin/module/ai-content', icon: Wand2 },
      { label: 'AI Image Metadata', path: '/admin/module/ai-image-meta', icon: Images },
      { label: 'Broken Link Checker', path: '/admin/module/broken-links', icon: Unlink },
      { label: 'Cache Manager', path: '/admin/module/cache', icon: Zap },
    ],
  },
];

export const flatNav = navGroups.flatMap(g => g.items.map(i => ({ ...i, group: g.label })));

export const entityCountGroups = {
  'Content Management': ['BlogPost', 'FAQ'],
  'Digital Asset Manager': ['GalleryItem'],
  'Customer Engagement': ['Review', 'ContactInquiry', 'Testimonial'],
};

export const staticCountGroups = ['Services', 'Device Library', 'Brand Library', 'Problem Library'];

export const moduleMeta = {
  pages: { title: 'Pages', description: 'Manage static CMS pages across the website.', icon: FileText },
  announcements: { title: 'Announcements', description: 'Publish site-wide announcements and banners.', icon: Megaphone },
  testimonials: { title: 'Testimonials', description: 'Client testimonials with bilingual support.', icon: MessageSquare, entity: 'Testimonial' },
  'case-studies': { title: 'Case Studies', description: 'Detailed recovery case studies.', icon: Briefcase },
  'success-stories': { title: 'Success Stories', description: 'Customer success stories.', icon: Trophy },
  'whatsapp-leads': { title: 'WhatsApp Leads', description: 'Leads captured via WhatsApp.', icon: MessageCircle },
  'live-chat': { title: 'Live Chat', description: 'Live chat transcripts and queues.', icon: MessagesSquare },
  redirects: { title: 'Redirect Manager', description: '301/302 redirects and expiry rules.', icon: Link2 },
  schema: { title: 'Schema Manager', description: 'Structured data / JSON-LD schemas.', icon: Code2 },
  'meta-tags': { title: 'Meta Tags', description: 'Global and per-page meta tags.', icon: Tags },
  sitemap: { title: 'Sitemap', description: 'XML sitemap generation and submission.', icon: Network },
  robots: { title: 'Robots.txt', description: 'Crawl rules and robots directives.', icon: FileText },
  'social-media': { title: 'Social Media', description: 'Social profiles and scheduled posts.', icon: Share2 },
  'email-templates': { title: 'Email Templates', description: 'Transactional and marketing emails.', icon: Mail },
  'lang-en': { title: 'English Content', description: 'English language content overview.', icon: Type },
  'lang-ar': { title: 'Arabic Content', description: 'Arabic language content overview.', icon: Type },
  'translation-status': { title: 'Translation Status', description: 'Bilingual translation progress.', icon: CheckCheck },
  roles: { title: 'Roles', description: 'User roles and access levels.', icon: UserCog },
  permissions: { title: 'Permissions', description: 'Granular permission matrix.', icon: KeyRound },
  'activity-logs': { title: 'Activity Logs', description: 'User activity across the CMS.', icon: ScrollText },
  'general-settings': { title: 'General Settings', description: 'Site-wide configuration.', icon: Settings2 },
  'contact-details': { title: 'Contact Details', description: 'Phone, email, and address.', icon: Phone },
  'business-hours': { title: 'Business Hours', description: 'Opening hours and holidays.', icon: Clock },
  'social-settings': { title: 'Social Media Settings', description: 'Social profile links.', icon: Share2 },
  branding: { title: 'Branding', description: 'Logo, colors, and typography.', icon: Palette },
  header: { title: 'Header', description: 'Navigation and header layout.', icon: PanelTop },
  footer: { title: 'Footer', description: 'Footer columns and links.', icon: PanelBottom },
  'homepage-sections': { title: 'Homepage Sections', description: 'Reorder and toggle homepage blocks.', icon: LayoutGrid },
  'cta-buttons': { title: 'CTA Buttons', description: 'Calls-to-action across the site.', icon: MousePointerClick },
  'audit-logs': { title: 'Audit Logs', description: 'Security and change audit trail.', icon: ScrollText },
  'login-history': { title: 'Login History', description: 'User login sessions.', icon: LogIn },
  'api-keys': { title: 'API Keys', description: 'API credentials and tokens.', icon: KeyRound },
  backups: { title: 'Backups', description: 'Database and media backups.', icon: Save },
  'system-health': { title: 'System Health', description: 'Uptime, performance, and queues.', icon: Activity },
  'bulk-import': { title: 'Bulk Import', description: 'Import content from CSV/JSON.', icon: Upload },
  'bulk-export': { title: 'Bulk Export', description: 'Export content to CSV/JSON.', icon: Download },
  'ai-content': { title: 'AI Content Generator', description: 'Generate articles and pages with AI.', icon: Wand2 },
  'ai-image-meta': { title: 'AI Image Metadata', description: 'Auto-generate ALT text and tags.', icon: Images },
  'broken-links': { title: 'Broken Link Checker', description: 'Scan and fix broken links.', icon: Unlink },
  cache: { title: 'Cache Manager', description: 'Clear and warm caches.', icon: Zap },
};

export function getModuleMeta(key) {
  if (moduleMeta[key]) return moduleMeta[key];
  const parts = key.split('-');
  const nice = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  return { title: nice, description: 'This module is part of the Space Recovery CMS.', icon: FileText };
}