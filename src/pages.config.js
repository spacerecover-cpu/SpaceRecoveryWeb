import { lazy } from 'react';
import __Layout from './Layout.jsx';

const Home = lazy(() => import('./pages/Home'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const DataRecovery = lazy(() => import('./pages/DataRecovery'));
const Blog = lazy(() => import('./pages/Blog'));
const FAQ = lazy(() => import('./pages/FAQ'));
const DigitalForensics = lazy(() => import('./pages/DigitalForensics'));
const DataDestruction = lazy(() => import('./pages/DataDestruction'));
const CyberSecurity = lazy(() => import('./pages/CyberSecurity'));
const DataBackup = lazy(() => import('./pages/DataBackup'));
const DataSecurityPolicy = lazy(() => import('./pages/DataSecurityPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const HDDRecovery = lazy(() => import('./pages/HDDRecovery'));
const SSDRecovery = lazy(() => import('./pages/SSDRecovery'));
const RAIDRecovery = lazy(() => import('./pages/RAIDRecovery'));
const MemoryCardRecovery = lazy(() => import('./pages/MemoryCardRecovery'));
const RansomwareRecovery = lazy(() => import('./pages/RansomwareRecovery'));
const MobileRecovery = lazy(() => import('./pages/MobileRecovery'));
const iMacRecovery = lazy(() => import('./pages/iMacRecovery'));
const LaptopRecovery = lazy(() => import('./pages/LaptopRecovery'));
const NASRecovery = lazy(() => import('./pages/NASRecovery'));
const CCTVRecovery = lazy(() => import('./pages/CCTVRecovery'));
const CameraRecovery = lazy(() => import('./pages/CameraRecovery'));
const TapeDriveRecovery = lazy(() => import('./pages/TapeDriveRecovery'));
const ITServices = lazy(() => import('./pages/ITServices'));
const DiagnosticWizard = lazy(() => import('./pages/DiagnosticWizard'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const DataTransfer = lazy(() => import('./pages/DataTransfer'));
const Services = lazy(() => import('./pages/Services'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Policy = lazy(() => import('./pages/Policy'));

export const PAGES = {
    "Home": Home,
    "Contact": Contact,
    "About": About,
    "DataRecovery": DataRecovery,
    "Blog": Blog,
    "FAQ": FAQ,
    "DigitalForensics": DigitalForensics,
    "DataDestruction": DataDestruction,
    "CyberSecurity": CyberSecurity,
    "DataBackup": DataBackup,
    "DataSecurityPolicy": DataSecurityPolicy,
    "TermsConditions": TermsConditions,
    "HDDRecovery": HDDRecovery,
    "SSDRecovery": SSDRecovery,
    "RAIDRecovery": RAIDRecovery,
    "MemoryCardRecovery": MemoryCardRecovery,
    "RansomwareRecovery": RansomwareRecovery,
    "MobileRecovery": MobileRecovery,
    "iMacRecovery": iMacRecovery,
    "LaptopRecovery": LaptopRecovery,
    "NASRecovery": NASRecovery,
    "CCTVRecovery": CCTVRecovery,
    "CameraRecovery": CameraRecovery,
    "TapeDriveRecovery": TapeDriveRecovery,
    "ITServices": ITServices,
    "DiagnosticWizard": DiagnosticWizard,
    "BlogPost": BlogPost,
    "DataTransfer": DataTransfer,
    "Services": Services,
    "Sitemap": Sitemap,
    "Gallery": Gallery,
    "Policy": Policy,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};