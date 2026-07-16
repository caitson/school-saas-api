import { PaginationDto, PaginatedResponseDto } from '../dto/pagination.dto';

export class PaginationUtil {
  static async paginate<T>(
    query: any,
    paginationDto: PaginationDto,
    filters?: any,
    searchFields?: string[],
  ): Promise<PaginatedResponseDto<T>> {
    const {
      page = 1,
      limit = 10,
      sortBy,
      order,
      search,
    } = paginationDto;
    const skip = Number((page - 1) * limit);

    const where: any = { ...filters };

    if (search && searchFields && searchFields.length > 0) {
      where.OR = searchFields.map(field => ({
        [field]: {
          contains: search,
          mode: 'insensitive',
        },
      }));
    }

    const [data, total] = await Promise.all([
      query.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: {
          [sortBy!]: order,
        },
      }),
      query.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }
}