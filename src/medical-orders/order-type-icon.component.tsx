import React from 'react';
import {
  Apple,
  Box,
  Cafe,
  Corn,
  Drink_01,
  Drink_02,
  Fish,
  Medication,
  Package,
  Pills,
  Restaurant,
  ShoppingCart,
  Sprout,
  Strawberry,
  Wheat,
} from '@carbon/react/icons';
import { MaybeIcon } from '@openmrs/esm-framework';

/**
 * Carbon icons an order type's `icon` setting can name, besides the `omrs-icon-*` icons of the
 * OpenMRS icon library. The list is fixed so only these icons end up in the bundle.
 */
export const carbonIcons = {
  Apple,
  Box,
  Cafe,
  Corn,
  Drink_01,
  Drink_02,
  Fish,
  Medication,
  Package,
  Pills,
  Restaurant,
  ShoppingCart,
  Sprout,
  Strawberry,
  Wheat,
} as const;

export const defaultOrderTypeIcon = 'omrs-icon-material-order';

interface OrderTypeIconProps {
  icon?: string;
  size: 16 | 24;
}

const OrderTypeIcon: React.FC<OrderTypeIconProps> = ({ icon, size }) => {
  const CarbonIcon = icon && Object.hasOwn(carbonIcons, icon) ? carbonIcons[icon as keyof typeof carbonIcons] : null;
  if (CarbonIcon) {
    return <CarbonIcon size={size} aria-hidden="true" />;
  }
  return <MaybeIcon icon={icon || defaultOrderTypeIcon} size={size} />;
};

export default OrderTypeIcon;
