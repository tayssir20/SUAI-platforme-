import type { Schema, Struct } from '@strapi/strapi';

export interface HomeStatistic extends Struct.ComponentSchema {
  collectionName: 'components_home_statistics';
  info: {
    displayName: 'Statistic';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['users', 'building', 'headphones', 'briefcase']
    >;
    label: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'home.statistic': HomeStatistic;
    }
  }
}
