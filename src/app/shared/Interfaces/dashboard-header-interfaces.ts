export interface INavLink {
    title: string;
    href: string;
    params: string;
    icon: string;
  }

export interface IHeaderMenuType {
    title: string;
    icon: string;
    links: INavLink[];
  }
