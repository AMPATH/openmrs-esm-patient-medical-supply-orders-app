import { Type, validators } from '@openmrs/esm-framework';

export const accentColors = ['purple', 'cyan', 'teal', 'magenta', 'orange', 'red', 'green', 'gray'] as const;
export type AccentColor = (typeof accentColors)[number];

export const configSchema = {
  orderTypes: {
    _type: Type.Array,
    _elements: {
      _type: Type.Object,
      orderTypeUuid: {
        _type: Type.UUID,
        _description: 'The UUID of the order type with the listed in the order basket',
      },
      restType: {
        _type: Type.String,
        _default: 'medicalsupplyorder',
        _description:
          "REST type the order is posted as: 'medicalsupplyorder' for medical supplies, 'commodityorder' for commodities such as nutrition (orderexpansion 2.2+). Must match the order type's Java class.",
      },
      quantityUnitsConceptUuid: {
        _type: Type.String,
        _default: '',
        _description:
          'Concept whose members (or answers, see quantityUnits.map) are the quantity units for this order type. Empty uses the global quantityUnits concept.',
      },
      orderableConceptSets: {
        _type: Type.Array,
        _description:
          "UUIDs of concepts that represent orderable concepts. Either the `conceptClass` should be given, or the `orderableConcepts`. If the orderableConcepts are not given, then it'll search concepts by concept class.",
        _elements: {
          _type: Type.UUID,
        },
      },
      label: {
        _type: Type.String,
        _default: '',
        _description:
          "Label shown on the order type's tile in the order basket, translated with the label as the key. Empty shows the order type's name.",
      },
      icon: {
        _type: Type.String,
        _default: 'omrs-icon-material-order',
        _description:
          "Icon shown on the order type's tile: an OpenMRS icon library name (e.g. 'omrs-icon-material-order') or one of these Carbon icons: Apple, Box, Cafe, Corn, Drink_01, Drink_02, Fish, Medication, Package, Pills, Restaurant, ShoppingCart, Sprout, Strawberry, Wheat.",
      },
      accentColor: {
        _type: Type.String,
        _default: 'purple',
        _description: `Accent color of the order type's tile: icon backdrop, left border and top border. One of: ${accentColors.join(', ')}.`,
        _validators: [validators.oneOf(accentColors)],
      },
    },
    _default: [
      {
        orderTypeUuid: '67a92bd6-0f88-11ea-8d71-362b9e155667',
        orderableConceptSets: ['4b573f1d-beb1-401a-92c3-b40409694f98'],
        icon: 'omrs-icon-user',
        accentColor: 'teal',
      },
    ],
  },
  showReferenceNumberField: {
    _type: Type.Boolean,
    _default: true,
    _description:
      'Whether to display the Reference number field in the Order form. This field maps to the accesion_number property in the Order data model',
  },
  quantityUnits: {
    _type: Type.Object,
    _description: 'Concept to be used for fetching quantity units',
    _default: {
      conceptUuid: '39ae0d04-48ed-4c03-a2a8-83556065b457',
      map: 'setMembers',
    },
    conceptUuid: {
      _type: Type.UUID,
      _description: 'UUID for the quantity units concepts',
      _default: '39ae0d04-48ed-4c03-a2a8-83556065b457',
    },
    map: {
      _type: Type.UUID,
      _description:
        "Whether to use the concept answers of the setMembers of the concept. One of 'answers' or 'setMembers'.",
      _default: 'setMembers',
      _validators: [validators.oneOf(['answers', 'setMembers'])],
    },
  },
};

export type ConfigObject = {
  orderTypes: Array<{
    orderTypeUuid: string;
    restType: string;
    quantityUnitsConceptUuid: string;
    orderableConceptSets: Array<string>;
    label: string;
    icon: string;
    accentColor: AccentColor;
  }>;
  showReferenceNumberField: boolean;
  quantityUnits: {
    conceptUuid: string;
    map: 'answers' | 'setMembers';
  };
};
