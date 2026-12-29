/* @layer shared-game @kind types */
import type { LocationKey } from '../location-key';
import type { PickField, RangeField, ValuesOfFields } from '../setting-pattern';

type SellerFields = { says: PickField; price: PickField; rupees: RangeField };

type SellerCommon = Record<never, never>;

type SellerSetting = ValuesOfFields<SellerFields>;

type SellerWords = 'names' | 'vague' | 'silent';

interface SellerTerms {
  says: SellerWords;
  price: number;
}

interface SellerPlace {
  id: string;
  location: LocationKey;
  price: number;
}

type SellerTermsView = Readonly<Partial<Record<LocationKey, SellerTerms>>>;

export type { SellerCommon, SellerFields, SellerPlace, SellerSetting, SellerTerms, SellerTermsView, SellerWords };
