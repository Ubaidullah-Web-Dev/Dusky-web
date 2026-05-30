export interface BrandInfo {
  name: string;
  version: string;
  license: string;
  updatedAt: string;
  gitHubUrl: string;
}

export interface NavigationItem {
  id: string;
  label: string;
}

export interface QuickStat {
  label: string;
  value: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  details: string;
}

export interface SidebarSpecs {
  licenseText: string;
  commercialUse: string;
  changelog: ChangelogItem[];
}

export interface OverviewInfo {
  title: string;
  subtitle: string;
  description: string;
  quickStats: QuickStat[];
  sidebarSpecs: SidebarSpecs;
}

export interface ConfigDownloadItem {
  release: string;
  type: string;
  details: string;
  size: string;
  url: string;
}

export interface IsoDownloadItem extends ConfigDownloadItem {
  checksum: string;
}

export interface DownloadTable {
  tableName: string;
  headers: string[];
  items: Array<{
    release: string;
    type: string;
    details: string;
    size: string;
    url: string;
    checksum?: string;
  }>;
}

export interface DownloadsInfo {
  title: string;
  description: string;
  configTables: DownloadTable[];
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesInfo {
  title: string;
  description: string;
  items: FeatureItem[];
}

export interface ConfigDetail {
  key: string;
  value: string;
}

export interface ConfigCategory {
  id: string;
  title: string;
  summary: string;
  icon: string;
  details: ConfigDetail[];
}

export interface ConfigsInfo {
  title: string;
  description: string;
  categories: ConfigCategory[];
}

export interface ScriptItem {
  name: string;
  path: string;
  shortcut: string;
  purpose: string;
  snippet: string;
}

export interface KeybindingItem {
  keys: string;
  action: string;
}

export interface UserscriptsInfo {
  title: string;
  description: string;
  scripts: ScriptItem[];
  keybindings: KeybindingItem[];
}

export interface GalleryItem {
  title: string;
  description: string;
  tag: string;
  placeholderText: string;
}

export interface ShowcaseInfo {
  title: string;
  description: string;
  gallery: GalleryItem[];
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  command: string;
}

export interface InstallTab {
  id: string;
  name: string;
  steps: StepItem[];
}

export interface InstallationInfo {
  title: string;
  description: string;
  tabs: InstallTab[];
}

export interface FooterInfo {
  copyright: string;
  subText: string;
}

export interface RootData {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  brand: BrandInfo;
  navigation: NavigationItem[];
  overview: OverviewInfo;
  downloads: DownloadsInfo;
  features: FeaturesInfo;
  configs: ConfigsInfo;
  userscripts: UserscriptsInfo;
  showcase: ShowcaseInfo;
  installation: InstallationInfo;
  footer: FooterInfo;
}
