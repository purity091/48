
export interface Feature {
  id: string;
  name: string;
  ourStatus: boolean;
  traditionalStatus: boolean;
  note: string;
}

export interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  features: Feature[];
  backgroundImage?: string;
}

export interface DesignTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  cardBg: string;
  accent: string;
  textColor: string;
}

export enum SidebarTab {
  Content = 'Content',
  Themes = 'Themes',
  CSS = 'CSS',
  Assets = 'Assets'
}
