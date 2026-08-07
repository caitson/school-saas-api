export class FilterUtil {
  static buildDateFilter(dataInicio?: string, dataFim?: string) {
    const filter: any = {};

    if (dataInicio && dataFim) {
      filter.gte = new Date(dataInicio);
      filter.lte = new Date(dataFim);
    } else if (dataInicio) {
      filter.gte = new Date(dataInicio);
    } else if (dataFim) {
      filter.lte = new Date(dataFim);
    }

    return Object.keys(filter).length > 0 ? filter : undefined;
  }

  static buildRangeFilter(min?: number, max?: number) {
    const filter: any = {};

    if (min !== undefined) filter.gte = min;
    if (max !== undefined) filter.lte = max;

    return Object.keys(filter).length > 0 ? filter : undefined;
  }

  static buildSearchFilter(search?: string, fields?: string[]) {
    if (!search || !fields || fields.length === 0) return undefined;

    return {
      OR: fields.map(field => ({
        [field]: {
          contains: search,
          mode: 'insensitive',
        },
      })),
    };
  }
}