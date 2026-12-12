import packagesData from '../cms/packages.json';

export interface MainlandPackage {
  id: string;
  name: string;
  duration: string;
  badge: string;
  startingPriceUsd: number;
  savingsNote: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  summary: string;
  includes: string[];
  days: { day: string; title: string; detail: string }[];
}

export interface TransferRoute {
  id: string;
  route: string;
  driveTime: string;
  flatRate1to4Usd: number;
  extraPaxUsd: number;
  popularEnRouteStops: string[];
  description: string;
}

export const MAINLAND_PACKAGES: MainlandPackage[] = packagesData.mainlandPackages;
export const ONE_DAY_COMBOS = packagesData.oneDayCombos;
export const TRANSFER_ROUTES: TransferRoute[] = packagesData.transferRoutes;
