
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Turma
 * 
 */
export type Turma = $Result.DefaultSelection<Prisma.$TurmaPayload>
/**
 * Model Aluno
 * 
 */
export type Aluno = $Result.DefaultSelection<Prisma.$AlunoPayload>
/**
 * Model Matricula
 * 
 */
export type Matricula = $Result.DefaultSelection<Prisma.$MatriculaPayload>
/**
 * Model Nota
 * 
 */
export type Nota = $Result.DefaultSelection<Prisma.$NotaPayload>
/**
 * Model Funcionario
 * 
 */
export type Funcionario = $Result.DefaultSelection<Prisma.$FuncionarioPayload>
/**
 * Model Disciplina
 * 
 */
export type Disciplina = $Result.DefaultSelection<Prisma.$DisciplinaPayload>
/**
 * Model ProfessorDisciplina
 * 
 */
export type ProfessorDisciplina = $Result.DefaultSelection<Prisma.$ProfessorDisciplinaPayload>
/**
 * Model Planejamento
 * 
 */
export type Planejamento = $Result.DefaultSelection<Prisma.$PlanejamentoPayload>
/**
 * Model PlanoAula
 * 
 */
export type PlanoAula = $Result.DefaultSelection<Prisma.$PlanoAulaPayload>
/**
 * Model Falta
 * 
 */
export type Falta = $Result.DefaultSelection<Prisma.$FaltaPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  admin: 'admin',
  professor: 'professor',
  aluno: 'aluno',
  secretaria: 'secretaria',
  rh: 'rh'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const Turno: {
  manha: 'manha',
  tarde: 'tarde',
  noite: 'noite'
};

export type Turno = (typeof Turno)[keyof typeof Turno]


export const Genero: {
  M: 'M',
  F: 'F'
};

export type Genero = (typeof Genero)[keyof typeof Genero]


export const StatusInscricao: {
  ativa: 'ativa',
  inativa: 'inativa',
  bloqueada: 'bloqueada'
};

export type StatusInscricao = (typeof StatusInscricao)[keyof typeof StatusInscricao]


export const StatusMatricula: {
  pendente: 'pendente',
  ativa: 'ativa',
  cancelada: 'cancelada',
  trancada: 'trancada',
  concluida: 'concluida'
};

export type StatusMatricula = (typeof StatusMatricula)[keyof typeof StatusMatricula]


export const Situacao: {
  aprovado: 'aprovado',
  reprovado: 'reprovado',
  recuperacao: 'recuperacao'
};

export type Situacao = (typeof Situacao)[keyof typeof Situacao]


export const StatusPlanejamento: {
  rascunho: 'rascunho',
  publicado: 'publicado',
  revisao: 'revisao'
};

export type StatusPlanejamento = (typeof StatusPlanejamento)[keyof typeof StatusPlanejamento]


export const StatusFalta: {
  registrada: 'registrada',
  justificada: 'justificada',
  abonada: 'abonada'
};

export type StatusFalta = (typeof StatusFalta)[keyof typeof StatusFalta]


export const RhRole: {
  professor: 'professor',
  secretaria: 'secretaria',
  coordenador: 'coordenador',
  diretor: 'diretor',
  inspetor: 'inspetor',
  rh: 'rh'
};

export type RhRole = (typeof RhRole)[keyof typeof RhRole]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type Turno = $Enums.Turno

export const Turno: typeof $Enums.Turno

export type Genero = $Enums.Genero

export const Genero: typeof $Enums.Genero

export type StatusInscricao = $Enums.StatusInscricao

export const StatusInscricao: typeof $Enums.StatusInscricao

export type StatusMatricula = $Enums.StatusMatricula

export const StatusMatricula: typeof $Enums.StatusMatricula

export type Situacao = $Enums.Situacao

export const Situacao: typeof $Enums.Situacao

export type StatusPlanejamento = $Enums.StatusPlanejamento

export const StatusPlanejamento: typeof $Enums.StatusPlanejamento

export type StatusFalta = $Enums.StatusFalta

export const StatusFalta: typeof $Enums.StatusFalta

export type RhRole = $Enums.RhRole

export const RhRole: typeof $Enums.RhRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Usuarios
 * const usuarios = await prisma.usuario.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Usuarios
   * const usuarios = await prisma.usuario.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.turma`: Exposes CRUD operations for the **Turma** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Turmas
    * const turmas = await prisma.turma.findMany()
    * ```
    */
  get turma(): Prisma.TurmaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.aluno`: Exposes CRUD operations for the **Aluno** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Alunos
    * const alunos = await prisma.aluno.findMany()
    * ```
    */
  get aluno(): Prisma.AlunoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.matricula`: Exposes CRUD operations for the **Matricula** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Matriculas
    * const matriculas = await prisma.matricula.findMany()
    * ```
    */
  get matricula(): Prisma.MatriculaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nota`: Exposes CRUD operations for the **Nota** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notas
    * const notas = await prisma.nota.findMany()
    * ```
    */
  get nota(): Prisma.NotaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.funcionario`: Exposes CRUD operations for the **Funcionario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Funcionarios
    * const funcionarios = await prisma.funcionario.findMany()
    * ```
    */
  get funcionario(): Prisma.FuncionarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.disciplina`: Exposes CRUD operations for the **Disciplina** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Disciplinas
    * const disciplinas = await prisma.disciplina.findMany()
    * ```
    */
  get disciplina(): Prisma.DisciplinaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.professorDisciplina`: Exposes CRUD operations for the **ProfessorDisciplina** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProfessorDisciplinas
    * const professorDisciplinas = await prisma.professorDisciplina.findMany()
    * ```
    */
  get professorDisciplina(): Prisma.ProfessorDisciplinaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.planejamento`: Exposes CRUD operations for the **Planejamento** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Planejamentos
    * const planejamentos = await prisma.planejamento.findMany()
    * ```
    */
  get planejamento(): Prisma.PlanejamentoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.planoAula`: Exposes CRUD operations for the **PlanoAula** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PlanoAulas
    * const planoAulas = await prisma.planoAula.findMany()
    * ```
    */
  get planoAula(): Prisma.PlanoAulaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.falta`: Exposes CRUD operations for the **Falta** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Faltas
    * const faltas = await prisma.falta.findMany()
    * ```
    */
  get falta(): Prisma.FaltaDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Usuario: 'Usuario',
    Turma: 'Turma',
    Aluno: 'Aluno',
    Matricula: 'Matricula',
    Nota: 'Nota',
    Funcionario: 'Funcionario',
    Disciplina: 'Disciplina',
    ProfessorDisciplina: 'ProfessorDisciplina',
    Planejamento: 'Planejamento',
    PlanoAula: 'PlanoAula',
    Falta: 'Falta'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "usuario" | "turma" | "aluno" | "matricula" | "nota" | "funcionario" | "disciplina" | "professorDisciplina" | "planejamento" | "planoAula" | "falta"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Turma: {
        payload: Prisma.$TurmaPayload<ExtArgs>
        fields: Prisma.TurmaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TurmaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TurmaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          findFirst: {
            args: Prisma.TurmaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TurmaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          findMany: {
            args: Prisma.TurmaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>[]
          }
          create: {
            args: Prisma.TurmaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          createMany: {
            args: Prisma.TurmaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TurmaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>[]
          }
          delete: {
            args: Prisma.TurmaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          update: {
            args: Prisma.TurmaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          deleteMany: {
            args: Prisma.TurmaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TurmaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TurmaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>[]
          }
          upsert: {
            args: Prisma.TurmaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TurmaPayload>
          }
          aggregate: {
            args: Prisma.TurmaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTurma>
          }
          groupBy: {
            args: Prisma.TurmaGroupByArgs<ExtArgs>
            result: $Utils.Optional<TurmaGroupByOutputType>[]
          }
          count: {
            args: Prisma.TurmaCountArgs<ExtArgs>
            result: $Utils.Optional<TurmaCountAggregateOutputType> | number
          }
        }
      }
      Aluno: {
        payload: Prisma.$AlunoPayload<ExtArgs>
        fields: Prisma.AlunoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AlunoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AlunoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          findFirst: {
            args: Prisma.AlunoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AlunoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          findMany: {
            args: Prisma.AlunoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>[]
          }
          create: {
            args: Prisma.AlunoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          createMany: {
            args: Prisma.AlunoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AlunoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>[]
          }
          delete: {
            args: Prisma.AlunoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          update: {
            args: Prisma.AlunoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          deleteMany: {
            args: Prisma.AlunoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AlunoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AlunoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>[]
          }
          upsert: {
            args: Prisma.AlunoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlunoPayload>
          }
          aggregate: {
            args: Prisma.AlunoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAluno>
          }
          groupBy: {
            args: Prisma.AlunoGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlunoGroupByOutputType>[]
          }
          count: {
            args: Prisma.AlunoCountArgs<ExtArgs>
            result: $Utils.Optional<AlunoCountAggregateOutputType> | number
          }
        }
      }
      Matricula: {
        payload: Prisma.$MatriculaPayload<ExtArgs>
        fields: Prisma.MatriculaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MatriculaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MatriculaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          findFirst: {
            args: Prisma.MatriculaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MatriculaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          findMany: {
            args: Prisma.MatriculaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>[]
          }
          create: {
            args: Prisma.MatriculaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          createMany: {
            args: Prisma.MatriculaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MatriculaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>[]
          }
          delete: {
            args: Prisma.MatriculaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          update: {
            args: Prisma.MatriculaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          deleteMany: {
            args: Prisma.MatriculaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MatriculaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MatriculaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>[]
          }
          upsert: {
            args: Prisma.MatriculaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MatriculaPayload>
          }
          aggregate: {
            args: Prisma.MatriculaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMatricula>
          }
          groupBy: {
            args: Prisma.MatriculaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MatriculaGroupByOutputType>[]
          }
          count: {
            args: Prisma.MatriculaCountArgs<ExtArgs>
            result: $Utils.Optional<MatriculaCountAggregateOutputType> | number
          }
        }
      }
      Nota: {
        payload: Prisma.$NotaPayload<ExtArgs>
        fields: Prisma.NotaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          findFirst: {
            args: Prisma.NotaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          findMany: {
            args: Prisma.NotaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>[]
          }
          create: {
            args: Prisma.NotaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          createMany: {
            args: Prisma.NotaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>[]
          }
          delete: {
            args: Prisma.NotaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          update: {
            args: Prisma.NotaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          deleteMany: {
            args: Prisma.NotaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NotaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>[]
          }
          upsert: {
            args: Prisma.NotaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotaPayload>
          }
          aggregate: {
            args: Prisma.NotaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNota>
          }
          groupBy: {
            args: Prisma.NotaGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotaGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotaCountArgs<ExtArgs>
            result: $Utils.Optional<NotaCountAggregateOutputType> | number
          }
        }
      }
      Funcionario: {
        payload: Prisma.$FuncionarioPayload<ExtArgs>
        fields: Prisma.FuncionarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FuncionarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FuncionarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          findFirst: {
            args: Prisma.FuncionarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FuncionarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          findMany: {
            args: Prisma.FuncionarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>[]
          }
          create: {
            args: Prisma.FuncionarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          createMany: {
            args: Prisma.FuncionarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FuncionarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>[]
          }
          delete: {
            args: Prisma.FuncionarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          update: {
            args: Prisma.FuncionarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          deleteMany: {
            args: Prisma.FuncionarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FuncionarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FuncionarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>[]
          }
          upsert: {
            args: Prisma.FuncionarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuncionarioPayload>
          }
          aggregate: {
            args: Prisma.FuncionarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFuncionario>
          }
          groupBy: {
            args: Prisma.FuncionarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<FuncionarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.FuncionarioCountArgs<ExtArgs>
            result: $Utils.Optional<FuncionarioCountAggregateOutputType> | number
          }
        }
      }
      Disciplina: {
        payload: Prisma.$DisciplinaPayload<ExtArgs>
        fields: Prisma.DisciplinaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DisciplinaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DisciplinaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          findFirst: {
            args: Prisma.DisciplinaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DisciplinaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          findMany: {
            args: Prisma.DisciplinaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>[]
          }
          create: {
            args: Prisma.DisciplinaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          createMany: {
            args: Prisma.DisciplinaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DisciplinaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>[]
          }
          delete: {
            args: Prisma.DisciplinaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          update: {
            args: Prisma.DisciplinaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          deleteMany: {
            args: Prisma.DisciplinaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DisciplinaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DisciplinaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>[]
          }
          upsert: {
            args: Prisma.DisciplinaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisciplinaPayload>
          }
          aggregate: {
            args: Prisma.DisciplinaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDisciplina>
          }
          groupBy: {
            args: Prisma.DisciplinaGroupByArgs<ExtArgs>
            result: $Utils.Optional<DisciplinaGroupByOutputType>[]
          }
          count: {
            args: Prisma.DisciplinaCountArgs<ExtArgs>
            result: $Utils.Optional<DisciplinaCountAggregateOutputType> | number
          }
        }
      }
      ProfessorDisciplina: {
        payload: Prisma.$ProfessorDisciplinaPayload<ExtArgs>
        fields: Prisma.ProfessorDisciplinaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProfessorDisciplinaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProfessorDisciplinaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          findFirst: {
            args: Prisma.ProfessorDisciplinaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProfessorDisciplinaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          findMany: {
            args: Prisma.ProfessorDisciplinaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>[]
          }
          create: {
            args: Prisma.ProfessorDisciplinaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          createMany: {
            args: Prisma.ProfessorDisciplinaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProfessorDisciplinaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>[]
          }
          delete: {
            args: Prisma.ProfessorDisciplinaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          update: {
            args: Prisma.ProfessorDisciplinaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          deleteMany: {
            args: Prisma.ProfessorDisciplinaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProfessorDisciplinaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProfessorDisciplinaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>[]
          }
          upsert: {
            args: Prisma.ProfessorDisciplinaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfessorDisciplinaPayload>
          }
          aggregate: {
            args: Prisma.ProfessorDisciplinaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProfessorDisciplina>
          }
          groupBy: {
            args: Prisma.ProfessorDisciplinaGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProfessorDisciplinaGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProfessorDisciplinaCountArgs<ExtArgs>
            result: $Utils.Optional<ProfessorDisciplinaCountAggregateOutputType> | number
          }
        }
      }
      Planejamento: {
        payload: Prisma.$PlanejamentoPayload<ExtArgs>
        fields: Prisma.PlanejamentoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlanejamentoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlanejamentoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          findFirst: {
            args: Prisma.PlanejamentoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlanejamentoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          findMany: {
            args: Prisma.PlanejamentoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>[]
          }
          create: {
            args: Prisma.PlanejamentoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          createMany: {
            args: Prisma.PlanejamentoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlanejamentoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>[]
          }
          delete: {
            args: Prisma.PlanejamentoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          update: {
            args: Prisma.PlanejamentoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          deleteMany: {
            args: Prisma.PlanejamentoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlanejamentoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlanejamentoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>[]
          }
          upsert: {
            args: Prisma.PlanejamentoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanejamentoPayload>
          }
          aggregate: {
            args: Prisma.PlanejamentoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlanejamento>
          }
          groupBy: {
            args: Prisma.PlanejamentoGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlanejamentoGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlanejamentoCountArgs<ExtArgs>
            result: $Utils.Optional<PlanejamentoCountAggregateOutputType> | number
          }
        }
      }
      PlanoAula: {
        payload: Prisma.$PlanoAulaPayload<ExtArgs>
        fields: Prisma.PlanoAulaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlanoAulaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlanoAulaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          findFirst: {
            args: Prisma.PlanoAulaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlanoAulaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          findMany: {
            args: Prisma.PlanoAulaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>[]
          }
          create: {
            args: Prisma.PlanoAulaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          createMany: {
            args: Prisma.PlanoAulaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlanoAulaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>[]
          }
          delete: {
            args: Prisma.PlanoAulaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          update: {
            args: Prisma.PlanoAulaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          deleteMany: {
            args: Prisma.PlanoAulaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlanoAulaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlanoAulaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>[]
          }
          upsert: {
            args: Prisma.PlanoAulaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanoAulaPayload>
          }
          aggregate: {
            args: Prisma.PlanoAulaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlanoAula>
          }
          groupBy: {
            args: Prisma.PlanoAulaGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlanoAulaGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlanoAulaCountArgs<ExtArgs>
            result: $Utils.Optional<PlanoAulaCountAggregateOutputType> | number
          }
        }
      }
      Falta: {
        payload: Prisma.$FaltaPayload<ExtArgs>
        fields: Prisma.FaltaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FaltaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FaltaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          findFirst: {
            args: Prisma.FaltaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FaltaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          findMany: {
            args: Prisma.FaltaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>[]
          }
          create: {
            args: Prisma.FaltaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          createMany: {
            args: Prisma.FaltaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FaltaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>[]
          }
          delete: {
            args: Prisma.FaltaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          update: {
            args: Prisma.FaltaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          deleteMany: {
            args: Prisma.FaltaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FaltaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FaltaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>[]
          }
          upsert: {
            args: Prisma.FaltaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FaltaPayload>
          }
          aggregate: {
            args: Prisma.FaltaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFalta>
          }
          groupBy: {
            args: Prisma.FaltaGroupByArgs<ExtArgs>
            result: $Utils.Optional<FaltaGroupByOutputType>[]
          }
          count: {
            args: Prisma.FaltaCountArgs<ExtArgs>
            result: $Utils.Optional<FaltaCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    usuario?: UsuarioOmit
    turma?: TurmaOmit
    aluno?: AlunoOmit
    matricula?: MatriculaOmit
    nota?: NotaOmit
    funcionario?: FuncionarioOmit
    disciplina?: DisciplinaOmit
    professorDisciplina?: ProfessorDisciplinaOmit
    planejamento?: PlanejamentoOmit
    planoAula?: PlanoAulaOmit
    falta?: FaltaOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    matriculas: number
    notas: number
    faltasAluno: number
    faltasProfessor: number
    planosAula: number
    planejamentos: number
    professorDisciplinas: number
    turmas: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    matriculas?: boolean | UsuarioCountOutputTypeCountMatriculasArgs
    notas?: boolean | UsuarioCountOutputTypeCountNotasArgs
    faltasAluno?: boolean | UsuarioCountOutputTypeCountFaltasAlunoArgs
    faltasProfessor?: boolean | UsuarioCountOutputTypeCountFaltasProfessorArgs
    planosAula?: boolean | UsuarioCountOutputTypeCountPlanosAulaArgs
    planejamentos?: boolean | UsuarioCountOutputTypeCountPlanejamentosArgs
    professorDisciplinas?: boolean | UsuarioCountOutputTypeCountProfessorDisciplinasArgs
    turmas?: boolean | UsuarioCountOutputTypeCountTurmasArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountMatriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatriculaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountNotasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountFaltasAlunoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountFaltasProfessorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountPlanosAulaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanoAulaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountPlanejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanejamentoWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountProfessorDisciplinasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfessorDisciplinaWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountTurmasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TurmaWhereInput
  }


  /**
   * Count Type TurmaCountOutputType
   */

  export type TurmaCountOutputType = {
    alunos: number
    matriculas: number
    notas: number
    faltas: number
    professorDisciplinas: number
    planejamentos: number
  }

  export type TurmaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    alunos?: boolean | TurmaCountOutputTypeCountAlunosArgs
    matriculas?: boolean | TurmaCountOutputTypeCountMatriculasArgs
    notas?: boolean | TurmaCountOutputTypeCountNotasArgs
    faltas?: boolean | TurmaCountOutputTypeCountFaltasArgs
    professorDisciplinas?: boolean | TurmaCountOutputTypeCountProfessorDisciplinasArgs
    planejamentos?: boolean | TurmaCountOutputTypeCountPlanejamentosArgs
  }

  // Custom InputTypes
  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TurmaCountOutputType
     */
    select?: TurmaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountAlunosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountMatriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatriculaWhereInput
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountNotasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaWhereInput
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountFaltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountProfessorDisciplinasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfessorDisciplinaWhereInput
  }

  /**
   * TurmaCountOutputType without action
   */
  export type TurmaCountOutputTypeCountPlanejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanejamentoWhereInput
  }


  /**
   * Count Type AlunoCountOutputType
   */

  export type AlunoCountOutputType = {
    matriculas: number
    notas: number
    faltas: number
  }

  export type AlunoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    matriculas?: boolean | AlunoCountOutputTypeCountMatriculasArgs
    notas?: boolean | AlunoCountOutputTypeCountNotasArgs
    faltas?: boolean | AlunoCountOutputTypeCountFaltasArgs
  }

  // Custom InputTypes
  /**
   * AlunoCountOutputType without action
   */
  export type AlunoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlunoCountOutputType
     */
    select?: AlunoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AlunoCountOutputType without action
   */
  export type AlunoCountOutputTypeCountMatriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatriculaWhereInput
  }

  /**
   * AlunoCountOutputType without action
   */
  export type AlunoCountOutputTypeCountNotasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaWhereInput
  }

  /**
   * AlunoCountOutputType without action
   */
  export type AlunoCountOutputTypeCountFaltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
  }


  /**
   * Count Type MatriculaCountOutputType
   */

  export type MatriculaCountOutputType = {
    usuarios: number
  }

  export type MatriculaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | MatriculaCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * MatriculaCountOutputType without action
   */
  export type MatriculaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MatriculaCountOutputType
     */
    select?: MatriculaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MatriculaCountOutputType without action
   */
  export type MatriculaCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }


  /**
   * Count Type DisciplinaCountOutputType
   */

  export type DisciplinaCountOutputType = {
    professores: number
    planejamentos: number
    faltas: number
  }

  export type DisciplinaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professores?: boolean | DisciplinaCountOutputTypeCountProfessoresArgs
    planejamentos?: boolean | DisciplinaCountOutputTypeCountPlanejamentosArgs
    faltas?: boolean | DisciplinaCountOutputTypeCountFaltasArgs
  }

  // Custom InputTypes
  /**
   * DisciplinaCountOutputType without action
   */
  export type DisciplinaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DisciplinaCountOutputType
     */
    select?: DisciplinaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DisciplinaCountOutputType without action
   */
  export type DisciplinaCountOutputTypeCountProfessoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfessorDisciplinaWhereInput
  }

  /**
   * DisciplinaCountOutputType without action
   */
  export type DisciplinaCountOutputTypeCountPlanejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanejamentoWhereInput
  }

  /**
   * DisciplinaCountOutputType without action
   */
  export type DisciplinaCountOutputTypeCountFaltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
  }


  /**
   * Count Type PlanejamentoCountOutputType
   */

  export type PlanejamentoCountOutputType = {
    planosAula: number
  }

  export type PlanejamentoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    planosAula?: boolean | PlanejamentoCountOutputTypeCountPlanosAulaArgs
  }

  // Custom InputTypes
  /**
   * PlanejamentoCountOutputType without action
   */
  export type PlanejamentoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanejamentoCountOutputType
     */
    select?: PlanejamentoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PlanejamentoCountOutputType without action
   */
  export type PlanejamentoCountOutputTypeCountPlanosAulaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanoAulaWhereInput
  }


  /**
   * Count Type FaltaCountOutputType
   */

  export type FaltaCountOutputType = {
    usuarios: number
  }

  export type FaltaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | FaltaCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * FaltaCountOutputType without action
   */
  export type FaltaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FaltaCountOutputType
     */
    select?: FaltaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FaltaCountOutputType without action
   */
  export type FaltaCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioAvgAggregateOutputType = {
    id: number | null
    turmaId: number | null
  }

  export type UsuarioSumAggregateOutputType = {
    id: number | null
    turmaId: number | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: number | null
    nome: string | null
    email: string | null
    senha: string | null
    role: $Enums.UserRole | null
    ativo: boolean | null
    dataCadastro: Date | null
    avatar: string | null
    turmaId: number | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    email: string | null
    senha: string | null
    role: $Enums.UserRole | null
    ativo: boolean | null
    dataCadastro: Date | null
    avatar: string | null
    turmaId: number | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    nome: number
    email: number
    senha: number
    role: number
    ativo: number
    dataCadastro: number
    avatar: number
    turmaId: number
    _all: number
  }


  export type UsuarioAvgAggregateInputType = {
    id?: true
    turmaId?: true
  }

  export type UsuarioSumAggregateInputType = {
    id?: true
    turmaId?: true
  }

  export type UsuarioMinAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    senha?: true
    role?: true
    ativo?: true
    dataCadastro?: true
    avatar?: true
    turmaId?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    senha?: true
    role?: true
    ativo?: true
    dataCadastro?: true
    avatar?: true
    turmaId?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    senha?: true
    role?: true
    ativo?: true
    dataCadastro?: true
    avatar?: true
    turmaId?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _avg?: UsuarioAvgAggregateInputType
    _sum?: UsuarioSumAggregateInputType
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo: boolean
    dataCadastro: Date
    avatar: string | null
    turmaId: number | null
    _count: UsuarioCountAggregateOutputType | null
    _avg: UsuarioAvgAggregateOutputType | null
    _sum: UsuarioSumAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    senha?: boolean
    role?: boolean
    ativo?: boolean
    dataCadastro?: boolean
    avatar?: boolean
    turmaId?: boolean
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
    matriculas?: boolean | Usuario$matriculasArgs<ExtArgs>
    notas?: boolean | Usuario$notasArgs<ExtArgs>
    faltasAluno?: boolean | Usuario$faltasAlunoArgs<ExtArgs>
    faltasProfessor?: boolean | Usuario$faltasProfessorArgs<ExtArgs>
    planosAula?: boolean | Usuario$planosAulaArgs<ExtArgs>
    planejamentos?: boolean | Usuario$planejamentosArgs<ExtArgs>
    professorDisciplinas?: boolean | Usuario$professorDisciplinasArgs<ExtArgs>
    turmas?: boolean | Usuario$turmasArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    senha?: boolean
    role?: boolean
    ativo?: boolean
    dataCadastro?: boolean
    avatar?: boolean
    turmaId?: boolean
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    senha?: boolean
    role?: boolean
    ativo?: boolean
    dataCadastro?: boolean
    avatar?: boolean
    turmaId?: boolean
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectScalar = {
    id?: boolean
    nome?: boolean
    email?: boolean
    senha?: boolean
    role?: boolean
    ativo?: boolean
    dataCadastro?: boolean
    avatar?: boolean
    turmaId?: boolean
  }

  export type UsuarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "email" | "senha" | "role" | "ativo" | "dataCadastro" | "avatar" | "turmaId", ExtArgs["result"]["usuario"]>
  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
    matriculas?: boolean | Usuario$matriculasArgs<ExtArgs>
    notas?: boolean | Usuario$notasArgs<ExtArgs>
    faltasAluno?: boolean | Usuario$faltasAlunoArgs<ExtArgs>
    faltasProfessor?: boolean | Usuario$faltasProfessorArgs<ExtArgs>
    planosAula?: boolean | Usuario$planosAulaArgs<ExtArgs>
    planejamentos?: boolean | Usuario$planejamentosArgs<ExtArgs>
    professorDisciplinas?: boolean | Usuario$professorDisciplinasArgs<ExtArgs>
    turmas?: boolean | Usuario$turmasArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
  }
  export type UsuarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    turma?: boolean | Usuario$turmaArgs<ExtArgs>
  }

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      turma: Prisma.$TurmaPayload<ExtArgs> | null
      matriculas: Prisma.$MatriculaPayload<ExtArgs>[]
      notas: Prisma.$NotaPayload<ExtArgs>[]
      faltasAluno: Prisma.$FaltaPayload<ExtArgs>[]
      faltasProfessor: Prisma.$FaltaPayload<ExtArgs>[]
      planosAula: Prisma.$PlanoAulaPayload<ExtArgs>[]
      planejamentos: Prisma.$PlanejamentoPayload<ExtArgs>[]
      professorDisciplinas: Prisma.$ProfessorDisciplinaPayload<ExtArgs>[]
      turmas: Prisma.$TurmaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      email: string
      senha: string
      role: $Enums.UserRole
      ativo: boolean
      dataCadastro: Date
      avatar: string | null
      turmaId: number | null
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Usuarios and returns the data saved in the database.
     * @param {UsuarioCreateManyAndReturnArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios and returns the data updated in the database.
     * @param {UsuarioUpdateManyAndReturnArgs} args - Arguments to update many Usuarios.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UsuarioUpdateManyAndReturnArgs>(args: SelectSubset<T, UsuarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    turma<T extends Usuario$turmaArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$turmaArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    matriculas<T extends Usuario$matriculasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$matriculasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notas<T extends Usuario$notasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$notasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faltasAluno<T extends Usuario$faltasAlunoArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$faltasAlunoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faltasProfessor<T extends Usuario$faltasProfessorArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$faltasProfessorArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    planosAula<T extends Usuario$planosAulaArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$planosAulaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    planejamentos<T extends Usuario$planejamentosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$planejamentosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    professorDisciplinas<T extends Usuario$professorDisciplinasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$professorDisciplinasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    turmas<T extends Usuario$turmasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$turmasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'Int'>
    readonly nome: FieldRef<"Usuario", 'String'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly senha: FieldRef<"Usuario", 'String'>
    readonly role: FieldRef<"Usuario", 'UserRole'>
    readonly ativo: FieldRef<"Usuario", 'Boolean'>
    readonly dataCadastro: FieldRef<"Usuario", 'DateTime'>
    readonly avatar: FieldRef<"Usuario", 'String'>
    readonly turmaId: FieldRef<"Usuario", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario createManyAndReturn
   */
  export type UsuarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario updateManyAndReturn
   */
  export type UsuarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to delete.
     */
    limit?: number
  }

  /**
   * Usuario.turma
   */
  export type Usuario$turmaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    where?: TurmaWhereInput
  }

  /**
   * Usuario.matriculas
   */
  export type Usuario$matriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    where?: MatriculaWhereInput
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    cursor?: MatriculaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Usuario.notas
   */
  export type Usuario$notasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    where?: NotaWhereInput
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    cursor?: NotaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Usuario.faltasAluno
   */
  export type Usuario$faltasAlunoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    cursor?: FaltaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Usuario.faltasProfessor
   */
  export type Usuario$faltasProfessorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    cursor?: FaltaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Usuario.planosAula
   */
  export type Usuario$planosAulaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    where?: PlanoAulaWhereInput
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    cursor?: PlanoAulaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanoAulaScalarFieldEnum | PlanoAulaScalarFieldEnum[]
  }

  /**
   * Usuario.planejamentos
   */
  export type Usuario$planejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    where?: PlanejamentoWhereInput
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    cursor?: PlanejamentoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Usuario.professorDisciplinas
   */
  export type Usuario$professorDisciplinasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    where?: ProfessorDisciplinaWhereInput
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    cursor?: ProfessorDisciplinaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * Usuario.turmas
   */
  export type Usuario$turmasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    where?: TurmaWhereInput
    orderBy?: TurmaOrderByWithRelationInput | TurmaOrderByWithRelationInput[]
    cursor?: TurmaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TurmaScalarFieldEnum | TurmaScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Turma
   */

  export type AggregateTurma = {
    _count: TurmaCountAggregateOutputType | null
    _avg: TurmaAvgAggregateOutputType | null
    _sum: TurmaSumAggregateOutputType | null
    _min: TurmaMinAggregateOutputType | null
    _max: TurmaMaxAggregateOutputType | null
  }

  export type TurmaAvgAggregateOutputType = {
    id: number | null
    ano: number | null
    professorId: number | null
    capacidade: number | null
  }

  export type TurmaSumAggregateOutputType = {
    id: number | null
    ano: number | null
    professorId: number | null
    capacidade: number | null
  }

  export type TurmaMinAggregateOutputType = {
    id: number | null
    nome: string | null
    ano: number | null
    turno: $Enums.Turno | null
    professorId: number | null
    capacidade: number | null
    ativo: boolean | null
    dataCriacao: Date | null
  }

  export type TurmaMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    ano: number | null
    turno: $Enums.Turno | null
    professorId: number | null
    capacidade: number | null
    ativo: boolean | null
    dataCriacao: Date | null
  }

  export type TurmaCountAggregateOutputType = {
    id: number
    nome: number
    ano: number
    turno: number
    professorId: number
    capacidade: number
    ativo: number
    dataCriacao: number
    _all: number
  }


  export type TurmaAvgAggregateInputType = {
    id?: true
    ano?: true
    professorId?: true
    capacidade?: true
  }

  export type TurmaSumAggregateInputType = {
    id?: true
    ano?: true
    professorId?: true
    capacidade?: true
  }

  export type TurmaMinAggregateInputType = {
    id?: true
    nome?: true
    ano?: true
    turno?: true
    professorId?: true
    capacidade?: true
    ativo?: true
    dataCriacao?: true
  }

  export type TurmaMaxAggregateInputType = {
    id?: true
    nome?: true
    ano?: true
    turno?: true
    professorId?: true
    capacidade?: true
    ativo?: true
    dataCriacao?: true
  }

  export type TurmaCountAggregateInputType = {
    id?: true
    nome?: true
    ano?: true
    turno?: true
    professorId?: true
    capacidade?: true
    ativo?: true
    dataCriacao?: true
    _all?: true
  }

  export type TurmaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Turma to aggregate.
     */
    where?: TurmaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmaOrderByWithRelationInput | TurmaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TurmaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Turmas
    **/
    _count?: true | TurmaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TurmaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TurmaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TurmaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TurmaMaxAggregateInputType
  }

  export type GetTurmaAggregateType<T extends TurmaAggregateArgs> = {
        [P in keyof T & keyof AggregateTurma]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTurma[P]>
      : GetScalarType<T[P], AggregateTurma[P]>
  }




  export type TurmaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TurmaWhereInput
    orderBy?: TurmaOrderByWithAggregationInput | TurmaOrderByWithAggregationInput[]
    by: TurmaScalarFieldEnum[] | TurmaScalarFieldEnum
    having?: TurmaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TurmaCountAggregateInputType | true
    _avg?: TurmaAvgAggregateInputType
    _sum?: TurmaSumAggregateInputType
    _min?: TurmaMinAggregateInputType
    _max?: TurmaMaxAggregateInputType
  }

  export type TurmaGroupByOutputType = {
    id: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo: boolean
    dataCriacao: Date
    _count: TurmaCountAggregateOutputType | null
    _avg: TurmaAvgAggregateOutputType | null
    _sum: TurmaSumAggregateOutputType | null
    _min: TurmaMinAggregateOutputType | null
    _max: TurmaMaxAggregateOutputType | null
  }

  type GetTurmaGroupByPayload<T extends TurmaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TurmaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TurmaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TurmaGroupByOutputType[P]>
            : GetScalarType<T[P], TurmaGroupByOutputType[P]>
        }
      >
    >


  export type TurmaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    ano?: boolean
    turno?: boolean
    professorId?: boolean
    capacidade?: boolean
    ativo?: boolean
    dataCriacao?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    alunos?: boolean | Turma$alunosArgs<ExtArgs>
    matriculas?: boolean | Turma$matriculasArgs<ExtArgs>
    notas?: boolean | Turma$notasArgs<ExtArgs>
    faltas?: boolean | Turma$faltasArgs<ExtArgs>
    professorDisciplinas?: boolean | Turma$professorDisciplinasArgs<ExtArgs>
    planejamentos?: boolean | Turma$planejamentosArgs<ExtArgs>
    _count?: boolean | TurmaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turma"]>

  export type TurmaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    ano?: boolean
    turno?: boolean
    professorId?: boolean
    capacidade?: boolean
    ativo?: boolean
    dataCriacao?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turma"]>

  export type TurmaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    ano?: boolean
    turno?: boolean
    professorId?: boolean
    capacidade?: boolean
    ativo?: boolean
    dataCriacao?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["turma"]>

  export type TurmaSelectScalar = {
    id?: boolean
    nome?: boolean
    ano?: boolean
    turno?: boolean
    professorId?: boolean
    capacidade?: boolean
    ativo?: boolean
    dataCriacao?: boolean
  }

  export type TurmaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "ano" | "turno" | "professorId" | "capacidade" | "ativo" | "dataCriacao", ExtArgs["result"]["turma"]>
  export type TurmaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    alunos?: boolean | Turma$alunosArgs<ExtArgs>
    matriculas?: boolean | Turma$matriculasArgs<ExtArgs>
    notas?: boolean | Turma$notasArgs<ExtArgs>
    faltas?: boolean | Turma$faltasArgs<ExtArgs>
    professorDisciplinas?: boolean | Turma$professorDisciplinasArgs<ExtArgs>
    planejamentos?: boolean | Turma$planejamentosArgs<ExtArgs>
    _count?: boolean | TurmaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TurmaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type TurmaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $TurmaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Turma"
    objects: {
      professor: Prisma.$UsuarioPayload<ExtArgs>
      alunos: Prisma.$UsuarioPayload<ExtArgs>[]
      matriculas: Prisma.$MatriculaPayload<ExtArgs>[]
      notas: Prisma.$NotaPayload<ExtArgs>[]
      faltas: Prisma.$FaltaPayload<ExtArgs>[]
      professorDisciplinas: Prisma.$ProfessorDisciplinaPayload<ExtArgs>[]
      planejamentos: Prisma.$PlanejamentoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      ano: number
      turno: $Enums.Turno
      professorId: number
      capacidade: number
      ativo: boolean
      dataCriacao: Date
    }, ExtArgs["result"]["turma"]>
    composites: {}
  }

  type TurmaGetPayload<S extends boolean | null | undefined | TurmaDefaultArgs> = $Result.GetResult<Prisma.$TurmaPayload, S>

  type TurmaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TurmaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TurmaCountAggregateInputType | true
    }

  export interface TurmaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Turma'], meta: { name: 'Turma' } }
    /**
     * Find zero or one Turma that matches the filter.
     * @param {TurmaFindUniqueArgs} args - Arguments to find a Turma
     * @example
     * // Get one Turma
     * const turma = await prisma.turma.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TurmaFindUniqueArgs>(args: SelectSubset<T, TurmaFindUniqueArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Turma that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TurmaFindUniqueOrThrowArgs} args - Arguments to find a Turma
     * @example
     * // Get one Turma
     * const turma = await prisma.turma.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TurmaFindUniqueOrThrowArgs>(args: SelectSubset<T, TurmaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Turma that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaFindFirstArgs} args - Arguments to find a Turma
     * @example
     * // Get one Turma
     * const turma = await prisma.turma.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TurmaFindFirstArgs>(args?: SelectSubset<T, TurmaFindFirstArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Turma that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaFindFirstOrThrowArgs} args - Arguments to find a Turma
     * @example
     * // Get one Turma
     * const turma = await prisma.turma.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TurmaFindFirstOrThrowArgs>(args?: SelectSubset<T, TurmaFindFirstOrThrowArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Turmas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Turmas
     * const turmas = await prisma.turma.findMany()
     * 
     * // Get first 10 Turmas
     * const turmas = await prisma.turma.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const turmaWithIdOnly = await prisma.turma.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TurmaFindManyArgs>(args?: SelectSubset<T, TurmaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Turma.
     * @param {TurmaCreateArgs} args - Arguments to create a Turma.
     * @example
     * // Create one Turma
     * const Turma = await prisma.turma.create({
     *   data: {
     *     // ... data to create a Turma
     *   }
     * })
     * 
     */
    create<T extends TurmaCreateArgs>(args: SelectSubset<T, TurmaCreateArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Turmas.
     * @param {TurmaCreateManyArgs} args - Arguments to create many Turmas.
     * @example
     * // Create many Turmas
     * const turma = await prisma.turma.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TurmaCreateManyArgs>(args?: SelectSubset<T, TurmaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Turmas and returns the data saved in the database.
     * @param {TurmaCreateManyAndReturnArgs} args - Arguments to create many Turmas.
     * @example
     * // Create many Turmas
     * const turma = await prisma.turma.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Turmas and only return the `id`
     * const turmaWithIdOnly = await prisma.turma.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TurmaCreateManyAndReturnArgs>(args?: SelectSubset<T, TurmaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Turma.
     * @param {TurmaDeleteArgs} args - Arguments to delete one Turma.
     * @example
     * // Delete one Turma
     * const Turma = await prisma.turma.delete({
     *   where: {
     *     // ... filter to delete one Turma
     *   }
     * })
     * 
     */
    delete<T extends TurmaDeleteArgs>(args: SelectSubset<T, TurmaDeleteArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Turma.
     * @param {TurmaUpdateArgs} args - Arguments to update one Turma.
     * @example
     * // Update one Turma
     * const turma = await prisma.turma.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TurmaUpdateArgs>(args: SelectSubset<T, TurmaUpdateArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Turmas.
     * @param {TurmaDeleteManyArgs} args - Arguments to filter Turmas to delete.
     * @example
     * // Delete a few Turmas
     * const { count } = await prisma.turma.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TurmaDeleteManyArgs>(args?: SelectSubset<T, TurmaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Turmas
     * const turma = await prisma.turma.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TurmaUpdateManyArgs>(args: SelectSubset<T, TurmaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Turmas and returns the data updated in the database.
     * @param {TurmaUpdateManyAndReturnArgs} args - Arguments to update many Turmas.
     * @example
     * // Update many Turmas
     * const turma = await prisma.turma.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Turmas and only return the `id`
     * const turmaWithIdOnly = await prisma.turma.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TurmaUpdateManyAndReturnArgs>(args: SelectSubset<T, TurmaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Turma.
     * @param {TurmaUpsertArgs} args - Arguments to update or create a Turma.
     * @example
     * // Update or create a Turma
     * const turma = await prisma.turma.upsert({
     *   create: {
     *     // ... data to create a Turma
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Turma we want to update
     *   }
     * })
     */
    upsert<T extends TurmaUpsertArgs>(args: SelectSubset<T, TurmaUpsertArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Turmas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaCountArgs} args - Arguments to filter Turmas to count.
     * @example
     * // Count the number of Turmas
     * const count = await prisma.turma.count({
     *   where: {
     *     // ... the filter for the Turmas we want to count
     *   }
     * })
    **/
    count<T extends TurmaCountArgs>(
      args?: Subset<T, TurmaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TurmaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Turma.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TurmaAggregateArgs>(args: Subset<T, TurmaAggregateArgs>): Prisma.PrismaPromise<GetTurmaAggregateType<T>>

    /**
     * Group by Turma.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TurmaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TurmaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TurmaGroupByArgs['orderBy'] }
        : { orderBy?: TurmaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TurmaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTurmaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Turma model
   */
  readonly fields: TurmaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Turma.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TurmaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    alunos<T extends Turma$alunosArgs<ExtArgs> = {}>(args?: Subset<T, Turma$alunosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    matriculas<T extends Turma$matriculasArgs<ExtArgs> = {}>(args?: Subset<T, Turma$matriculasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notas<T extends Turma$notasArgs<ExtArgs> = {}>(args?: Subset<T, Turma$notasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faltas<T extends Turma$faltasArgs<ExtArgs> = {}>(args?: Subset<T, Turma$faltasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    professorDisciplinas<T extends Turma$professorDisciplinasArgs<ExtArgs> = {}>(args?: Subset<T, Turma$professorDisciplinasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    planejamentos<T extends Turma$planejamentosArgs<ExtArgs> = {}>(args?: Subset<T, Turma$planejamentosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Turma model
   */
  interface TurmaFieldRefs {
    readonly id: FieldRef<"Turma", 'Int'>
    readonly nome: FieldRef<"Turma", 'String'>
    readonly ano: FieldRef<"Turma", 'Int'>
    readonly turno: FieldRef<"Turma", 'Turno'>
    readonly professorId: FieldRef<"Turma", 'Int'>
    readonly capacidade: FieldRef<"Turma", 'Int'>
    readonly ativo: FieldRef<"Turma", 'Boolean'>
    readonly dataCriacao: FieldRef<"Turma", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Turma findUnique
   */
  export type TurmaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter, which Turma to fetch.
     */
    where: TurmaWhereUniqueInput
  }

  /**
   * Turma findUniqueOrThrow
   */
  export type TurmaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter, which Turma to fetch.
     */
    where: TurmaWhereUniqueInput
  }

  /**
   * Turma findFirst
   */
  export type TurmaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter, which Turma to fetch.
     */
    where?: TurmaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmaOrderByWithRelationInput | TurmaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Turmas.
     */
    cursor?: TurmaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Turmas.
     */
    distinct?: TurmaScalarFieldEnum | TurmaScalarFieldEnum[]
  }

  /**
   * Turma findFirstOrThrow
   */
  export type TurmaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter, which Turma to fetch.
     */
    where?: TurmaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmaOrderByWithRelationInput | TurmaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Turmas.
     */
    cursor?: TurmaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Turmas.
     */
    distinct?: TurmaScalarFieldEnum | TurmaScalarFieldEnum[]
  }

  /**
   * Turma findMany
   */
  export type TurmaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter, which Turmas to fetch.
     */
    where?: TurmaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Turmas to fetch.
     */
    orderBy?: TurmaOrderByWithRelationInput | TurmaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Turmas.
     */
    cursor?: TurmaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Turmas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Turmas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Turmas.
     */
    distinct?: TurmaScalarFieldEnum | TurmaScalarFieldEnum[]
  }

  /**
   * Turma create
   */
  export type TurmaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * The data needed to create a Turma.
     */
    data: XOR<TurmaCreateInput, TurmaUncheckedCreateInput>
  }

  /**
   * Turma createMany
   */
  export type TurmaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Turmas.
     */
    data: TurmaCreateManyInput | TurmaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Turma createManyAndReturn
   */
  export type TurmaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * The data used to create many Turmas.
     */
    data: TurmaCreateManyInput | TurmaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Turma update
   */
  export type TurmaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * The data needed to update a Turma.
     */
    data: XOR<TurmaUpdateInput, TurmaUncheckedUpdateInput>
    /**
     * Choose, which Turma to update.
     */
    where: TurmaWhereUniqueInput
  }

  /**
   * Turma updateMany
   */
  export type TurmaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Turmas.
     */
    data: XOR<TurmaUpdateManyMutationInput, TurmaUncheckedUpdateManyInput>
    /**
     * Filter which Turmas to update
     */
    where?: TurmaWhereInput
    /**
     * Limit how many Turmas to update.
     */
    limit?: number
  }

  /**
   * Turma updateManyAndReturn
   */
  export type TurmaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * The data used to update Turmas.
     */
    data: XOR<TurmaUpdateManyMutationInput, TurmaUncheckedUpdateManyInput>
    /**
     * Filter which Turmas to update
     */
    where?: TurmaWhereInput
    /**
     * Limit how many Turmas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Turma upsert
   */
  export type TurmaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * The filter to search for the Turma to update in case it exists.
     */
    where: TurmaWhereUniqueInput
    /**
     * In case the Turma found by the `where` argument doesn't exist, create a new Turma with this data.
     */
    create: XOR<TurmaCreateInput, TurmaUncheckedCreateInput>
    /**
     * In case the Turma was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TurmaUpdateInput, TurmaUncheckedUpdateInput>
  }

  /**
   * Turma delete
   */
  export type TurmaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
    /**
     * Filter which Turma to delete.
     */
    where: TurmaWhereUniqueInput
  }

  /**
   * Turma deleteMany
   */
  export type TurmaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Turmas to delete
     */
    where?: TurmaWhereInput
    /**
     * Limit how many Turmas to delete.
     */
    limit?: number
  }

  /**
   * Turma.alunos
   */
  export type Turma$alunosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Turma.matriculas
   */
  export type Turma$matriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    where?: MatriculaWhereInput
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    cursor?: MatriculaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Turma.notas
   */
  export type Turma$notasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    where?: NotaWhereInput
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    cursor?: NotaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Turma.faltas
   */
  export type Turma$faltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    cursor?: FaltaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Turma.professorDisciplinas
   */
  export type Turma$professorDisciplinasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    where?: ProfessorDisciplinaWhereInput
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    cursor?: ProfessorDisciplinaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * Turma.planejamentos
   */
  export type Turma$planejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    where?: PlanejamentoWhereInput
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    cursor?: PlanejamentoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Turma without action
   */
  export type TurmaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Turma
     */
    select?: TurmaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Turma
     */
    omit?: TurmaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TurmaInclude<ExtArgs> | null
  }


  /**
   * Model Aluno
   */

  export type AggregateAluno = {
    _count: AlunoCountAggregateOutputType | null
    _avg: AlunoAvgAggregateOutputType | null
    _sum: AlunoSumAggregateOutputType | null
    _min: AlunoMinAggregateOutputType | null
    _max: AlunoMaxAggregateOutputType | null
  }

  export type AlunoAvgAggregateOutputType = {
    id: number | null
  }

  export type AlunoSumAggregateOutputType = {
    id: number | null
  }

  export type AlunoMinAggregateOutputType = {
    id: number | null
    nome: string | null
    dataNascimento: Date | null
    genero: $Enums.Genero | null
    nif: string | null
    email: string | null
    telefone: string | null
    endereco: string | null
    nomePai: string | null
    nomeMae: string | null
    telefoneResponsavel: string | null
    responsavel: string | null
    contatoResponsavel: string | null
    dataInscricao: Date | null
    numeroInscricao: string | null
    statusInscricao: $Enums.StatusInscricao | null
    observacao: string | null
    ativo: boolean | null
  }

  export type AlunoMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    dataNascimento: Date | null
    genero: $Enums.Genero | null
    nif: string | null
    email: string | null
    telefone: string | null
    endereco: string | null
    nomePai: string | null
    nomeMae: string | null
    telefoneResponsavel: string | null
    responsavel: string | null
    contatoResponsavel: string | null
    dataInscricao: Date | null
    numeroInscricao: string | null
    statusInscricao: $Enums.StatusInscricao | null
    observacao: string | null
    ativo: boolean | null
  }

  export type AlunoCountAggregateOutputType = {
    id: number
    nome: number
    dataNascimento: number
    genero: number
    nif: number
    email: number
    telefone: number
    endereco: number
    nomePai: number
    nomeMae: number
    telefoneResponsavel: number
    responsavel: number
    contatoResponsavel: number
    dataInscricao: number
    numeroInscricao: number
    statusInscricao: number
    observacao: number
    ativo: number
    _all: number
  }


  export type AlunoAvgAggregateInputType = {
    id?: true
  }

  export type AlunoSumAggregateInputType = {
    id?: true
  }

  export type AlunoMinAggregateInputType = {
    id?: true
    nome?: true
    dataNascimento?: true
    genero?: true
    nif?: true
    email?: true
    telefone?: true
    endereco?: true
    nomePai?: true
    nomeMae?: true
    telefoneResponsavel?: true
    responsavel?: true
    contatoResponsavel?: true
    dataInscricao?: true
    numeroInscricao?: true
    statusInscricao?: true
    observacao?: true
    ativo?: true
  }

  export type AlunoMaxAggregateInputType = {
    id?: true
    nome?: true
    dataNascimento?: true
    genero?: true
    nif?: true
    email?: true
    telefone?: true
    endereco?: true
    nomePai?: true
    nomeMae?: true
    telefoneResponsavel?: true
    responsavel?: true
    contatoResponsavel?: true
    dataInscricao?: true
    numeroInscricao?: true
    statusInscricao?: true
    observacao?: true
    ativo?: true
  }

  export type AlunoCountAggregateInputType = {
    id?: true
    nome?: true
    dataNascimento?: true
    genero?: true
    nif?: true
    email?: true
    telefone?: true
    endereco?: true
    nomePai?: true
    nomeMae?: true
    telefoneResponsavel?: true
    responsavel?: true
    contatoResponsavel?: true
    dataInscricao?: true
    numeroInscricao?: true
    statusInscricao?: true
    observacao?: true
    ativo?: true
    _all?: true
  }

  export type AlunoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Aluno to aggregate.
     */
    where?: AlunoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alunos to fetch.
     */
    orderBy?: AlunoOrderByWithRelationInput | AlunoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AlunoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alunos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alunos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Alunos
    **/
    _count?: true | AlunoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AlunoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AlunoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlunoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlunoMaxAggregateInputType
  }

  export type GetAlunoAggregateType<T extends AlunoAggregateArgs> = {
        [P in keyof T & keyof AggregateAluno]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAluno[P]>
      : GetScalarType<T[P], AggregateAluno[P]>
  }




  export type AlunoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlunoWhereInput
    orderBy?: AlunoOrderByWithAggregationInput | AlunoOrderByWithAggregationInput[]
    by: AlunoScalarFieldEnum[] | AlunoScalarFieldEnum
    having?: AlunoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlunoCountAggregateInputType | true
    _avg?: AlunoAvgAggregateInputType
    _sum?: AlunoSumAggregateInputType
    _min?: AlunoMinAggregateInputType
    _max?: AlunoMaxAggregateInputType
  }

  export type AlunoGroupByOutputType = {
    id: number
    nome: string
    dataNascimento: Date
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao: Date
    numeroInscricao: string
    statusInscricao: $Enums.StatusInscricao
    observacao: string | null
    ativo: boolean
    _count: AlunoCountAggregateOutputType | null
    _avg: AlunoAvgAggregateOutputType | null
    _sum: AlunoSumAggregateOutputType | null
    _min: AlunoMinAggregateOutputType | null
    _max: AlunoMaxAggregateOutputType | null
  }

  type GetAlunoGroupByPayload<T extends AlunoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlunoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlunoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlunoGroupByOutputType[P]>
            : GetScalarType<T[P], AlunoGroupByOutputType[P]>
        }
      >
    >


  export type AlunoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    dataNascimento?: boolean
    genero?: boolean
    nif?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    nomePai?: boolean
    nomeMae?: boolean
    telefoneResponsavel?: boolean
    responsavel?: boolean
    contatoResponsavel?: boolean
    dataInscricao?: boolean
    numeroInscricao?: boolean
    statusInscricao?: boolean
    observacao?: boolean
    ativo?: boolean
    matriculas?: boolean | Aluno$matriculasArgs<ExtArgs>
    notas?: boolean | Aluno$notasArgs<ExtArgs>
    faltas?: boolean | Aluno$faltasArgs<ExtArgs>
    _count?: boolean | AlunoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["aluno"]>

  export type AlunoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    dataNascimento?: boolean
    genero?: boolean
    nif?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    nomePai?: boolean
    nomeMae?: boolean
    telefoneResponsavel?: boolean
    responsavel?: boolean
    contatoResponsavel?: boolean
    dataInscricao?: boolean
    numeroInscricao?: boolean
    statusInscricao?: boolean
    observacao?: boolean
    ativo?: boolean
  }, ExtArgs["result"]["aluno"]>

  export type AlunoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    dataNascimento?: boolean
    genero?: boolean
    nif?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    nomePai?: boolean
    nomeMae?: boolean
    telefoneResponsavel?: boolean
    responsavel?: boolean
    contatoResponsavel?: boolean
    dataInscricao?: boolean
    numeroInscricao?: boolean
    statusInscricao?: boolean
    observacao?: boolean
    ativo?: boolean
  }, ExtArgs["result"]["aluno"]>

  export type AlunoSelectScalar = {
    id?: boolean
    nome?: boolean
    dataNascimento?: boolean
    genero?: boolean
    nif?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    nomePai?: boolean
    nomeMae?: boolean
    telefoneResponsavel?: boolean
    responsavel?: boolean
    contatoResponsavel?: boolean
    dataInscricao?: boolean
    numeroInscricao?: boolean
    statusInscricao?: boolean
    observacao?: boolean
    ativo?: boolean
  }

  export type AlunoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "dataNascimento" | "genero" | "nif" | "email" | "telefone" | "endereco" | "nomePai" | "nomeMae" | "telefoneResponsavel" | "responsavel" | "contatoResponsavel" | "dataInscricao" | "numeroInscricao" | "statusInscricao" | "observacao" | "ativo", ExtArgs["result"]["aluno"]>
  export type AlunoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    matriculas?: boolean | Aluno$matriculasArgs<ExtArgs>
    notas?: boolean | Aluno$notasArgs<ExtArgs>
    faltas?: boolean | Aluno$faltasArgs<ExtArgs>
    _count?: boolean | AlunoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AlunoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AlunoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AlunoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Aluno"
    objects: {
      matriculas: Prisma.$MatriculaPayload<ExtArgs>[]
      notas: Prisma.$NotaPayload<ExtArgs>[]
      faltas: Prisma.$FaltaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      dataNascimento: Date
      genero: $Enums.Genero
      nif: string
      email: string
      telefone: string
      endereco: string
      nomePai: string
      nomeMae: string
      telefoneResponsavel: string
      responsavel: string
      contatoResponsavel: string
      dataInscricao: Date
      numeroInscricao: string
      statusInscricao: $Enums.StatusInscricao
      observacao: string | null
      ativo: boolean
    }, ExtArgs["result"]["aluno"]>
    composites: {}
  }

  type AlunoGetPayload<S extends boolean | null | undefined | AlunoDefaultArgs> = $Result.GetResult<Prisma.$AlunoPayload, S>

  type AlunoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AlunoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlunoCountAggregateInputType | true
    }

  export interface AlunoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Aluno'], meta: { name: 'Aluno' } }
    /**
     * Find zero or one Aluno that matches the filter.
     * @param {AlunoFindUniqueArgs} args - Arguments to find a Aluno
     * @example
     * // Get one Aluno
     * const aluno = await prisma.aluno.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AlunoFindUniqueArgs>(args: SelectSubset<T, AlunoFindUniqueArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Aluno that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AlunoFindUniqueOrThrowArgs} args - Arguments to find a Aluno
     * @example
     * // Get one Aluno
     * const aluno = await prisma.aluno.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AlunoFindUniqueOrThrowArgs>(args: SelectSubset<T, AlunoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Aluno that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoFindFirstArgs} args - Arguments to find a Aluno
     * @example
     * // Get one Aluno
     * const aluno = await prisma.aluno.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AlunoFindFirstArgs>(args?: SelectSubset<T, AlunoFindFirstArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Aluno that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoFindFirstOrThrowArgs} args - Arguments to find a Aluno
     * @example
     * // Get one Aluno
     * const aluno = await prisma.aluno.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AlunoFindFirstOrThrowArgs>(args?: SelectSubset<T, AlunoFindFirstOrThrowArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Alunos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Alunos
     * const alunos = await prisma.aluno.findMany()
     * 
     * // Get first 10 Alunos
     * const alunos = await prisma.aluno.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const alunoWithIdOnly = await prisma.aluno.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AlunoFindManyArgs>(args?: SelectSubset<T, AlunoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Aluno.
     * @param {AlunoCreateArgs} args - Arguments to create a Aluno.
     * @example
     * // Create one Aluno
     * const Aluno = await prisma.aluno.create({
     *   data: {
     *     // ... data to create a Aluno
     *   }
     * })
     * 
     */
    create<T extends AlunoCreateArgs>(args: SelectSubset<T, AlunoCreateArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Alunos.
     * @param {AlunoCreateManyArgs} args - Arguments to create many Alunos.
     * @example
     * // Create many Alunos
     * const aluno = await prisma.aluno.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AlunoCreateManyArgs>(args?: SelectSubset<T, AlunoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Alunos and returns the data saved in the database.
     * @param {AlunoCreateManyAndReturnArgs} args - Arguments to create many Alunos.
     * @example
     * // Create many Alunos
     * const aluno = await prisma.aluno.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Alunos and only return the `id`
     * const alunoWithIdOnly = await prisma.aluno.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AlunoCreateManyAndReturnArgs>(args?: SelectSubset<T, AlunoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Aluno.
     * @param {AlunoDeleteArgs} args - Arguments to delete one Aluno.
     * @example
     * // Delete one Aluno
     * const Aluno = await prisma.aluno.delete({
     *   where: {
     *     // ... filter to delete one Aluno
     *   }
     * })
     * 
     */
    delete<T extends AlunoDeleteArgs>(args: SelectSubset<T, AlunoDeleteArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Aluno.
     * @param {AlunoUpdateArgs} args - Arguments to update one Aluno.
     * @example
     * // Update one Aluno
     * const aluno = await prisma.aluno.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AlunoUpdateArgs>(args: SelectSubset<T, AlunoUpdateArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Alunos.
     * @param {AlunoDeleteManyArgs} args - Arguments to filter Alunos to delete.
     * @example
     * // Delete a few Alunos
     * const { count } = await prisma.aluno.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AlunoDeleteManyArgs>(args?: SelectSubset<T, AlunoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alunos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Alunos
     * const aluno = await prisma.aluno.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AlunoUpdateManyArgs>(args: SelectSubset<T, AlunoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alunos and returns the data updated in the database.
     * @param {AlunoUpdateManyAndReturnArgs} args - Arguments to update many Alunos.
     * @example
     * // Update many Alunos
     * const aluno = await prisma.aluno.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Alunos and only return the `id`
     * const alunoWithIdOnly = await prisma.aluno.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AlunoUpdateManyAndReturnArgs>(args: SelectSubset<T, AlunoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Aluno.
     * @param {AlunoUpsertArgs} args - Arguments to update or create a Aluno.
     * @example
     * // Update or create a Aluno
     * const aluno = await prisma.aluno.upsert({
     *   create: {
     *     // ... data to create a Aluno
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Aluno we want to update
     *   }
     * })
     */
    upsert<T extends AlunoUpsertArgs>(args: SelectSubset<T, AlunoUpsertArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Alunos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoCountArgs} args - Arguments to filter Alunos to count.
     * @example
     * // Count the number of Alunos
     * const count = await prisma.aluno.count({
     *   where: {
     *     // ... the filter for the Alunos we want to count
     *   }
     * })
    **/
    count<T extends AlunoCountArgs>(
      args?: Subset<T, AlunoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlunoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Aluno.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AlunoAggregateArgs>(args: Subset<T, AlunoAggregateArgs>): Prisma.PrismaPromise<GetAlunoAggregateType<T>>

    /**
     * Group by Aluno.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlunoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AlunoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AlunoGroupByArgs['orderBy'] }
        : { orderBy?: AlunoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AlunoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlunoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Aluno model
   */
  readonly fields: AlunoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Aluno.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AlunoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    matriculas<T extends Aluno$matriculasArgs<ExtArgs> = {}>(args?: Subset<T, Aluno$matriculasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notas<T extends Aluno$notasArgs<ExtArgs> = {}>(args?: Subset<T, Aluno$notasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faltas<T extends Aluno$faltasArgs<ExtArgs> = {}>(args?: Subset<T, Aluno$faltasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Aluno model
   */
  interface AlunoFieldRefs {
    readonly id: FieldRef<"Aluno", 'Int'>
    readonly nome: FieldRef<"Aluno", 'String'>
    readonly dataNascimento: FieldRef<"Aluno", 'DateTime'>
    readonly genero: FieldRef<"Aluno", 'Genero'>
    readonly nif: FieldRef<"Aluno", 'String'>
    readonly email: FieldRef<"Aluno", 'String'>
    readonly telefone: FieldRef<"Aluno", 'String'>
    readonly endereco: FieldRef<"Aluno", 'String'>
    readonly nomePai: FieldRef<"Aluno", 'String'>
    readonly nomeMae: FieldRef<"Aluno", 'String'>
    readonly telefoneResponsavel: FieldRef<"Aluno", 'String'>
    readonly responsavel: FieldRef<"Aluno", 'String'>
    readonly contatoResponsavel: FieldRef<"Aluno", 'String'>
    readonly dataInscricao: FieldRef<"Aluno", 'DateTime'>
    readonly numeroInscricao: FieldRef<"Aluno", 'String'>
    readonly statusInscricao: FieldRef<"Aluno", 'StatusInscricao'>
    readonly observacao: FieldRef<"Aluno", 'String'>
    readonly ativo: FieldRef<"Aluno", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Aluno findUnique
   */
  export type AlunoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter, which Aluno to fetch.
     */
    where: AlunoWhereUniqueInput
  }

  /**
   * Aluno findUniqueOrThrow
   */
  export type AlunoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter, which Aluno to fetch.
     */
    where: AlunoWhereUniqueInput
  }

  /**
   * Aluno findFirst
   */
  export type AlunoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter, which Aluno to fetch.
     */
    where?: AlunoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alunos to fetch.
     */
    orderBy?: AlunoOrderByWithRelationInput | AlunoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alunos.
     */
    cursor?: AlunoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alunos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alunos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alunos.
     */
    distinct?: AlunoScalarFieldEnum | AlunoScalarFieldEnum[]
  }

  /**
   * Aluno findFirstOrThrow
   */
  export type AlunoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter, which Aluno to fetch.
     */
    where?: AlunoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alunos to fetch.
     */
    orderBy?: AlunoOrderByWithRelationInput | AlunoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alunos.
     */
    cursor?: AlunoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alunos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alunos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alunos.
     */
    distinct?: AlunoScalarFieldEnum | AlunoScalarFieldEnum[]
  }

  /**
   * Aluno findMany
   */
  export type AlunoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter, which Alunos to fetch.
     */
    where?: AlunoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alunos to fetch.
     */
    orderBy?: AlunoOrderByWithRelationInput | AlunoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Alunos.
     */
    cursor?: AlunoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alunos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alunos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alunos.
     */
    distinct?: AlunoScalarFieldEnum | AlunoScalarFieldEnum[]
  }

  /**
   * Aluno create
   */
  export type AlunoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * The data needed to create a Aluno.
     */
    data: XOR<AlunoCreateInput, AlunoUncheckedCreateInput>
  }

  /**
   * Aluno createMany
   */
  export type AlunoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Alunos.
     */
    data: AlunoCreateManyInput | AlunoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Aluno createManyAndReturn
   */
  export type AlunoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * The data used to create many Alunos.
     */
    data: AlunoCreateManyInput | AlunoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Aluno update
   */
  export type AlunoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * The data needed to update a Aluno.
     */
    data: XOR<AlunoUpdateInput, AlunoUncheckedUpdateInput>
    /**
     * Choose, which Aluno to update.
     */
    where: AlunoWhereUniqueInput
  }

  /**
   * Aluno updateMany
   */
  export type AlunoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Alunos.
     */
    data: XOR<AlunoUpdateManyMutationInput, AlunoUncheckedUpdateManyInput>
    /**
     * Filter which Alunos to update
     */
    where?: AlunoWhereInput
    /**
     * Limit how many Alunos to update.
     */
    limit?: number
  }

  /**
   * Aluno updateManyAndReturn
   */
  export type AlunoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * The data used to update Alunos.
     */
    data: XOR<AlunoUpdateManyMutationInput, AlunoUncheckedUpdateManyInput>
    /**
     * Filter which Alunos to update
     */
    where?: AlunoWhereInput
    /**
     * Limit how many Alunos to update.
     */
    limit?: number
  }

  /**
   * Aluno upsert
   */
  export type AlunoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * The filter to search for the Aluno to update in case it exists.
     */
    where: AlunoWhereUniqueInput
    /**
     * In case the Aluno found by the `where` argument doesn't exist, create a new Aluno with this data.
     */
    create: XOR<AlunoCreateInput, AlunoUncheckedCreateInput>
    /**
     * In case the Aluno was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AlunoUpdateInput, AlunoUncheckedUpdateInput>
  }

  /**
   * Aluno delete
   */
  export type AlunoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
    /**
     * Filter which Aluno to delete.
     */
    where: AlunoWhereUniqueInput
  }

  /**
   * Aluno deleteMany
   */
  export type AlunoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alunos to delete
     */
    where?: AlunoWhereInput
    /**
     * Limit how many Alunos to delete.
     */
    limit?: number
  }

  /**
   * Aluno.matriculas
   */
  export type Aluno$matriculasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    where?: MatriculaWhereInput
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    cursor?: MatriculaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Aluno.notas
   */
  export type Aluno$notasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    where?: NotaWhereInput
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    cursor?: NotaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Aluno.faltas
   */
  export type Aluno$faltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    cursor?: FaltaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Aluno without action
   */
  export type AlunoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aluno
     */
    select?: AlunoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aluno
     */
    omit?: AlunoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlunoInclude<ExtArgs> | null
  }


  /**
   * Model Matricula
   */

  export type AggregateMatricula = {
    _count: MatriculaCountAggregateOutputType | null
    _avg: MatriculaAvgAggregateOutputType | null
    _sum: MatriculaSumAggregateOutputType | null
    _min: MatriculaMinAggregateOutputType | null
    _max: MatriculaMaxAggregateOutputType | null
  }

  export type MatriculaAvgAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    anoLetivo: number | null
    valorMensalidade: Decimal | null
    desconto: Decimal | null
  }

  export type MatriculaSumAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    anoLetivo: number | null
    valorMensalidade: Decimal | null
    desconto: Decimal | null
  }

  export type MatriculaMinAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    anoLetivo: number | null
    dataMatricula: Date | null
    dataRenovacao: Date | null
    statusMatricula: $Enums.StatusMatricula | null
    numeroMatricula: string | null
    valorMensalidade: Decimal | null
    desconto: Decimal | null
    formaPagamento: string | null
    observacao: string | null
    ativo: boolean | null
  }

  export type MatriculaMaxAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    anoLetivo: number | null
    dataMatricula: Date | null
    dataRenovacao: Date | null
    statusMatricula: $Enums.StatusMatricula | null
    numeroMatricula: string | null
    valorMensalidade: Decimal | null
    desconto: Decimal | null
    formaPagamento: string | null
    observacao: string | null
    ativo: boolean | null
  }

  export type MatriculaCountAggregateOutputType = {
    id: number
    alunoId: number
    turmaId: number
    anoLetivo: number
    dataMatricula: number
    dataRenovacao: number
    statusMatricula: number
    numeroMatricula: number
    valorMensalidade: number
    desconto: number
    formaPagamento: number
    observacao: number
    ativo: number
    _all: number
  }


  export type MatriculaAvgAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    anoLetivo?: true
    valorMensalidade?: true
    desconto?: true
  }

  export type MatriculaSumAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    anoLetivo?: true
    valorMensalidade?: true
    desconto?: true
  }

  export type MatriculaMinAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    anoLetivo?: true
    dataMatricula?: true
    dataRenovacao?: true
    statusMatricula?: true
    numeroMatricula?: true
    valorMensalidade?: true
    desconto?: true
    formaPagamento?: true
    observacao?: true
    ativo?: true
  }

  export type MatriculaMaxAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    anoLetivo?: true
    dataMatricula?: true
    dataRenovacao?: true
    statusMatricula?: true
    numeroMatricula?: true
    valorMensalidade?: true
    desconto?: true
    formaPagamento?: true
    observacao?: true
    ativo?: true
  }

  export type MatriculaCountAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    anoLetivo?: true
    dataMatricula?: true
    dataRenovacao?: true
    statusMatricula?: true
    numeroMatricula?: true
    valorMensalidade?: true
    desconto?: true
    formaPagamento?: true
    observacao?: true
    ativo?: true
    _all?: true
  }

  export type MatriculaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Matricula to aggregate.
     */
    where?: MatriculaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matriculas to fetch.
     */
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MatriculaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matriculas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matriculas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Matriculas
    **/
    _count?: true | MatriculaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MatriculaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MatriculaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MatriculaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MatriculaMaxAggregateInputType
  }

  export type GetMatriculaAggregateType<T extends MatriculaAggregateArgs> = {
        [P in keyof T & keyof AggregateMatricula]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMatricula[P]>
      : GetScalarType<T[P], AggregateMatricula[P]>
  }




  export type MatriculaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MatriculaWhereInput
    orderBy?: MatriculaOrderByWithAggregationInput | MatriculaOrderByWithAggregationInput[]
    by: MatriculaScalarFieldEnum[] | MatriculaScalarFieldEnum
    having?: MatriculaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MatriculaCountAggregateInputType | true
    _avg?: MatriculaAvgAggregateInputType
    _sum?: MatriculaSumAggregateInputType
    _min?: MatriculaMinAggregateInputType
    _max?: MatriculaMaxAggregateInputType
  }

  export type MatriculaGroupByOutputType = {
    id: number
    alunoId: number
    turmaId: number
    anoLetivo: number
    dataMatricula: Date
    dataRenovacao: Date | null
    statusMatricula: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal
    desconto: Decimal | null
    formaPagamento: string
    observacao: string | null
    ativo: boolean
    _count: MatriculaCountAggregateOutputType | null
    _avg: MatriculaAvgAggregateOutputType | null
    _sum: MatriculaSumAggregateOutputType | null
    _min: MatriculaMinAggregateOutputType | null
    _max: MatriculaMaxAggregateOutputType | null
  }

  type GetMatriculaGroupByPayload<T extends MatriculaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MatriculaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MatriculaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MatriculaGroupByOutputType[P]>
            : GetScalarType<T[P], MatriculaGroupByOutputType[P]>
        }
      >
    >


  export type MatriculaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    dataMatricula?: boolean
    dataRenovacao?: boolean
    statusMatricula?: boolean
    numeroMatricula?: boolean
    valorMensalidade?: boolean
    desconto?: boolean
    formaPagamento?: boolean
    observacao?: boolean
    ativo?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    usuarios?: boolean | Matricula$usuariosArgs<ExtArgs>
    _count?: boolean | MatriculaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["matricula"]>

  export type MatriculaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    dataMatricula?: boolean
    dataRenovacao?: boolean
    statusMatricula?: boolean
    numeroMatricula?: boolean
    valorMensalidade?: boolean
    desconto?: boolean
    formaPagamento?: boolean
    observacao?: boolean
    ativo?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["matricula"]>

  export type MatriculaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    dataMatricula?: boolean
    dataRenovacao?: boolean
    statusMatricula?: boolean
    numeroMatricula?: boolean
    valorMensalidade?: boolean
    desconto?: boolean
    formaPagamento?: boolean
    observacao?: boolean
    ativo?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["matricula"]>

  export type MatriculaSelectScalar = {
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    dataMatricula?: boolean
    dataRenovacao?: boolean
    statusMatricula?: boolean
    numeroMatricula?: boolean
    valorMensalidade?: boolean
    desconto?: boolean
    formaPagamento?: boolean
    observacao?: boolean
    ativo?: boolean
  }

  export type MatriculaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "alunoId" | "turmaId" | "anoLetivo" | "dataMatricula" | "dataRenovacao" | "statusMatricula" | "numeroMatricula" | "valorMensalidade" | "desconto" | "formaPagamento" | "observacao" | "ativo", ExtArgs["result"]["matricula"]>
  export type MatriculaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    usuarios?: boolean | Matricula$usuariosArgs<ExtArgs>
    _count?: boolean | MatriculaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MatriculaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }
  export type MatriculaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }

  export type $MatriculaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Matricula"
    objects: {
      aluno: Prisma.$AlunoPayload<ExtArgs>
      turma: Prisma.$TurmaPayload<ExtArgs>
      usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      alunoId: number
      turmaId: number
      anoLetivo: number
      dataMatricula: Date
      dataRenovacao: Date | null
      statusMatricula: $Enums.StatusMatricula
      numeroMatricula: string
      valorMensalidade: Prisma.Decimal
      desconto: Prisma.Decimal | null
      formaPagamento: string
      observacao: string | null
      ativo: boolean
    }, ExtArgs["result"]["matricula"]>
    composites: {}
  }

  type MatriculaGetPayload<S extends boolean | null | undefined | MatriculaDefaultArgs> = $Result.GetResult<Prisma.$MatriculaPayload, S>

  type MatriculaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MatriculaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MatriculaCountAggregateInputType | true
    }

  export interface MatriculaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Matricula'], meta: { name: 'Matricula' } }
    /**
     * Find zero or one Matricula that matches the filter.
     * @param {MatriculaFindUniqueArgs} args - Arguments to find a Matricula
     * @example
     * // Get one Matricula
     * const matricula = await prisma.matricula.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MatriculaFindUniqueArgs>(args: SelectSubset<T, MatriculaFindUniqueArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Matricula that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MatriculaFindUniqueOrThrowArgs} args - Arguments to find a Matricula
     * @example
     * // Get one Matricula
     * const matricula = await prisma.matricula.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MatriculaFindUniqueOrThrowArgs>(args: SelectSubset<T, MatriculaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Matricula that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaFindFirstArgs} args - Arguments to find a Matricula
     * @example
     * // Get one Matricula
     * const matricula = await prisma.matricula.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MatriculaFindFirstArgs>(args?: SelectSubset<T, MatriculaFindFirstArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Matricula that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaFindFirstOrThrowArgs} args - Arguments to find a Matricula
     * @example
     * // Get one Matricula
     * const matricula = await prisma.matricula.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MatriculaFindFirstOrThrowArgs>(args?: SelectSubset<T, MatriculaFindFirstOrThrowArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Matriculas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Matriculas
     * const matriculas = await prisma.matricula.findMany()
     * 
     * // Get first 10 Matriculas
     * const matriculas = await prisma.matricula.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const matriculaWithIdOnly = await prisma.matricula.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MatriculaFindManyArgs>(args?: SelectSubset<T, MatriculaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Matricula.
     * @param {MatriculaCreateArgs} args - Arguments to create a Matricula.
     * @example
     * // Create one Matricula
     * const Matricula = await prisma.matricula.create({
     *   data: {
     *     // ... data to create a Matricula
     *   }
     * })
     * 
     */
    create<T extends MatriculaCreateArgs>(args: SelectSubset<T, MatriculaCreateArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Matriculas.
     * @param {MatriculaCreateManyArgs} args - Arguments to create many Matriculas.
     * @example
     * // Create many Matriculas
     * const matricula = await prisma.matricula.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MatriculaCreateManyArgs>(args?: SelectSubset<T, MatriculaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Matriculas and returns the data saved in the database.
     * @param {MatriculaCreateManyAndReturnArgs} args - Arguments to create many Matriculas.
     * @example
     * // Create many Matriculas
     * const matricula = await prisma.matricula.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Matriculas and only return the `id`
     * const matriculaWithIdOnly = await prisma.matricula.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MatriculaCreateManyAndReturnArgs>(args?: SelectSubset<T, MatriculaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Matricula.
     * @param {MatriculaDeleteArgs} args - Arguments to delete one Matricula.
     * @example
     * // Delete one Matricula
     * const Matricula = await prisma.matricula.delete({
     *   where: {
     *     // ... filter to delete one Matricula
     *   }
     * })
     * 
     */
    delete<T extends MatriculaDeleteArgs>(args: SelectSubset<T, MatriculaDeleteArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Matricula.
     * @param {MatriculaUpdateArgs} args - Arguments to update one Matricula.
     * @example
     * // Update one Matricula
     * const matricula = await prisma.matricula.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MatriculaUpdateArgs>(args: SelectSubset<T, MatriculaUpdateArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Matriculas.
     * @param {MatriculaDeleteManyArgs} args - Arguments to filter Matriculas to delete.
     * @example
     * // Delete a few Matriculas
     * const { count } = await prisma.matricula.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MatriculaDeleteManyArgs>(args?: SelectSubset<T, MatriculaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Matriculas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Matriculas
     * const matricula = await prisma.matricula.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MatriculaUpdateManyArgs>(args: SelectSubset<T, MatriculaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Matriculas and returns the data updated in the database.
     * @param {MatriculaUpdateManyAndReturnArgs} args - Arguments to update many Matriculas.
     * @example
     * // Update many Matriculas
     * const matricula = await prisma.matricula.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Matriculas and only return the `id`
     * const matriculaWithIdOnly = await prisma.matricula.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MatriculaUpdateManyAndReturnArgs>(args: SelectSubset<T, MatriculaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Matricula.
     * @param {MatriculaUpsertArgs} args - Arguments to update or create a Matricula.
     * @example
     * // Update or create a Matricula
     * const matricula = await prisma.matricula.upsert({
     *   create: {
     *     // ... data to create a Matricula
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Matricula we want to update
     *   }
     * })
     */
    upsert<T extends MatriculaUpsertArgs>(args: SelectSubset<T, MatriculaUpsertArgs<ExtArgs>>): Prisma__MatriculaClient<$Result.GetResult<Prisma.$MatriculaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Matriculas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaCountArgs} args - Arguments to filter Matriculas to count.
     * @example
     * // Count the number of Matriculas
     * const count = await prisma.matricula.count({
     *   where: {
     *     // ... the filter for the Matriculas we want to count
     *   }
     * })
    **/
    count<T extends MatriculaCountArgs>(
      args?: Subset<T, MatriculaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MatriculaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Matricula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MatriculaAggregateArgs>(args: Subset<T, MatriculaAggregateArgs>): Prisma.PrismaPromise<GetMatriculaAggregateType<T>>

    /**
     * Group by Matricula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MatriculaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MatriculaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MatriculaGroupByArgs['orderBy'] }
        : { orderBy?: MatriculaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MatriculaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMatriculaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Matricula model
   */
  readonly fields: MatriculaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Matricula.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MatriculaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    aluno<T extends AlunoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AlunoDefaultArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    turma<T extends TurmaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmaDefaultArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    usuarios<T extends Matricula$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, Matricula$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Matricula model
   */
  interface MatriculaFieldRefs {
    readonly id: FieldRef<"Matricula", 'Int'>
    readonly alunoId: FieldRef<"Matricula", 'Int'>
    readonly turmaId: FieldRef<"Matricula", 'Int'>
    readonly anoLetivo: FieldRef<"Matricula", 'Int'>
    readonly dataMatricula: FieldRef<"Matricula", 'DateTime'>
    readonly dataRenovacao: FieldRef<"Matricula", 'DateTime'>
    readonly statusMatricula: FieldRef<"Matricula", 'StatusMatricula'>
    readonly numeroMatricula: FieldRef<"Matricula", 'String'>
    readonly valorMensalidade: FieldRef<"Matricula", 'Decimal'>
    readonly desconto: FieldRef<"Matricula", 'Decimal'>
    readonly formaPagamento: FieldRef<"Matricula", 'String'>
    readonly observacao: FieldRef<"Matricula", 'String'>
    readonly ativo: FieldRef<"Matricula", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Matricula findUnique
   */
  export type MatriculaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter, which Matricula to fetch.
     */
    where: MatriculaWhereUniqueInput
  }

  /**
   * Matricula findUniqueOrThrow
   */
  export type MatriculaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter, which Matricula to fetch.
     */
    where: MatriculaWhereUniqueInput
  }

  /**
   * Matricula findFirst
   */
  export type MatriculaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter, which Matricula to fetch.
     */
    where?: MatriculaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matriculas to fetch.
     */
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Matriculas.
     */
    cursor?: MatriculaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matriculas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matriculas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Matriculas.
     */
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Matricula findFirstOrThrow
   */
  export type MatriculaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter, which Matricula to fetch.
     */
    where?: MatriculaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matriculas to fetch.
     */
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Matriculas.
     */
    cursor?: MatriculaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matriculas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matriculas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Matriculas.
     */
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Matricula findMany
   */
  export type MatriculaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter, which Matriculas to fetch.
     */
    where?: MatriculaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Matriculas to fetch.
     */
    orderBy?: MatriculaOrderByWithRelationInput | MatriculaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Matriculas.
     */
    cursor?: MatriculaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Matriculas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Matriculas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Matriculas.
     */
    distinct?: MatriculaScalarFieldEnum | MatriculaScalarFieldEnum[]
  }

  /**
   * Matricula create
   */
  export type MatriculaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * The data needed to create a Matricula.
     */
    data: XOR<MatriculaCreateInput, MatriculaUncheckedCreateInput>
  }

  /**
   * Matricula createMany
   */
  export type MatriculaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Matriculas.
     */
    data: MatriculaCreateManyInput | MatriculaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Matricula createManyAndReturn
   */
  export type MatriculaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * The data used to create many Matriculas.
     */
    data: MatriculaCreateManyInput | MatriculaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Matricula update
   */
  export type MatriculaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * The data needed to update a Matricula.
     */
    data: XOR<MatriculaUpdateInput, MatriculaUncheckedUpdateInput>
    /**
     * Choose, which Matricula to update.
     */
    where: MatriculaWhereUniqueInput
  }

  /**
   * Matricula updateMany
   */
  export type MatriculaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Matriculas.
     */
    data: XOR<MatriculaUpdateManyMutationInput, MatriculaUncheckedUpdateManyInput>
    /**
     * Filter which Matriculas to update
     */
    where?: MatriculaWhereInput
    /**
     * Limit how many Matriculas to update.
     */
    limit?: number
  }

  /**
   * Matricula updateManyAndReturn
   */
  export type MatriculaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * The data used to update Matriculas.
     */
    data: XOR<MatriculaUpdateManyMutationInput, MatriculaUncheckedUpdateManyInput>
    /**
     * Filter which Matriculas to update
     */
    where?: MatriculaWhereInput
    /**
     * Limit how many Matriculas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Matricula upsert
   */
  export type MatriculaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * The filter to search for the Matricula to update in case it exists.
     */
    where: MatriculaWhereUniqueInput
    /**
     * In case the Matricula found by the `where` argument doesn't exist, create a new Matricula with this data.
     */
    create: XOR<MatriculaCreateInput, MatriculaUncheckedCreateInput>
    /**
     * In case the Matricula was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MatriculaUpdateInput, MatriculaUncheckedUpdateInput>
  }

  /**
   * Matricula delete
   */
  export type MatriculaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
    /**
     * Filter which Matricula to delete.
     */
    where: MatriculaWhereUniqueInput
  }

  /**
   * Matricula deleteMany
   */
  export type MatriculaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Matriculas to delete
     */
    where?: MatriculaWhereInput
    /**
     * Limit how many Matriculas to delete.
     */
    limit?: number
  }

  /**
   * Matricula.usuarios
   */
  export type Matricula$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Matricula without action
   */
  export type MatriculaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Matricula
     */
    select?: MatriculaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Matricula
     */
    omit?: MatriculaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MatriculaInclude<ExtArgs> | null
  }


  /**
   * Model Nota
   */

  export type AggregateNota = {
    _count: NotaCountAggregateOutputType | null
    _avg: NotaAvgAggregateOutputType | null
    _sum: NotaSumAggregateOutputType | null
    _min: NotaMinAggregateOutputType | null
    _max: NotaMaxAggregateOutputType | null
  }

  export type NotaAvgAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    bimestre: number | null
    valor: Decimal | null
    peso: Decimal | null
    professorId: number | null
  }

  export type NotaSumAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    bimestre: number | null
    valor: Decimal | null
    peso: Decimal | null
    professorId: number | null
  }

  export type NotaMinAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplina: string | null
    bimestre: number | null
    valor: Decimal | null
    peso: Decimal | null
    dataLancamento: Date | null
    professorId: number | null
    observacao: string | null
  }

  export type NotaMaxAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplina: string | null
    bimestre: number | null
    valor: Decimal | null
    peso: Decimal | null
    dataLancamento: Date | null
    professorId: number | null
    observacao: string | null
  }

  export type NotaCountAggregateOutputType = {
    id: number
    alunoId: number
    turmaId: number
    disciplina: number
    bimestre: number
    valor: number
    peso: number
    dataLancamento: number
    professorId: number
    observacao: number
    _all: number
  }


  export type NotaAvgAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    bimestre?: true
    valor?: true
    peso?: true
    professorId?: true
  }

  export type NotaSumAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    bimestre?: true
    valor?: true
    peso?: true
    professorId?: true
  }

  export type NotaMinAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplina?: true
    bimestre?: true
    valor?: true
    peso?: true
    dataLancamento?: true
    professorId?: true
    observacao?: true
  }

  export type NotaMaxAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplina?: true
    bimestre?: true
    valor?: true
    peso?: true
    dataLancamento?: true
    professorId?: true
    observacao?: true
  }

  export type NotaCountAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplina?: true
    bimestre?: true
    valor?: true
    peso?: true
    dataLancamento?: true
    professorId?: true
    observacao?: true
    _all?: true
  }

  export type NotaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Nota to aggregate.
     */
    where?: NotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notas to fetch.
     */
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Notas
    **/
    _count?: true | NotaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotaMaxAggregateInputType
  }

  export type GetNotaAggregateType<T extends NotaAggregateArgs> = {
        [P in keyof T & keyof AggregateNota]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNota[P]>
      : GetScalarType<T[P], AggregateNota[P]>
  }




  export type NotaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotaWhereInput
    orderBy?: NotaOrderByWithAggregationInput | NotaOrderByWithAggregationInput[]
    by: NotaScalarFieldEnum[] | NotaScalarFieldEnum
    having?: NotaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotaCountAggregateInputType | true
    _avg?: NotaAvgAggregateInputType
    _sum?: NotaSumAggregateInputType
    _min?: NotaMinAggregateInputType
    _max?: NotaMaxAggregateInputType
  }

  export type NotaGroupByOutputType = {
    id: number
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal
    peso: Decimal | null
    dataLancamento: Date
    professorId: number
    observacao: string | null
    _count: NotaCountAggregateOutputType | null
    _avg: NotaAvgAggregateOutputType | null
    _sum: NotaSumAggregateOutputType | null
    _min: NotaMinAggregateOutputType | null
    _max: NotaMaxAggregateOutputType | null
  }

  type GetNotaGroupByPayload<T extends NotaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotaGroupByOutputType[P]>
            : GetScalarType<T[P], NotaGroupByOutputType[P]>
        }
      >
    >


  export type NotaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplina?: boolean
    bimestre?: boolean
    valor?: boolean
    peso?: boolean
    dataLancamento?: boolean
    professorId?: boolean
    observacao?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["nota"]>

  export type NotaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplina?: boolean
    bimestre?: boolean
    valor?: boolean
    peso?: boolean
    dataLancamento?: boolean
    professorId?: boolean
    observacao?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["nota"]>

  export type NotaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplina?: boolean
    bimestre?: boolean
    valor?: boolean
    peso?: boolean
    dataLancamento?: boolean
    professorId?: boolean
    observacao?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["nota"]>

  export type NotaSelectScalar = {
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplina?: boolean
    bimestre?: boolean
    valor?: boolean
    peso?: boolean
    dataLancamento?: boolean
    professorId?: boolean
    observacao?: boolean
  }

  export type NotaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "alunoId" | "turmaId" | "disciplina" | "bimestre" | "valor" | "peso" | "dataLancamento" | "professorId" | "observacao", ExtArgs["result"]["nota"]>
  export type NotaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type NotaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type NotaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $NotaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Nota"
    objects: {
      aluno: Prisma.$AlunoPayload<ExtArgs>
      turma: Prisma.$TurmaPayload<ExtArgs>
      professor: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      alunoId: number
      turmaId: number
      disciplina: string
      bimestre: number
      valor: Prisma.Decimal
      peso: Prisma.Decimal | null
      dataLancamento: Date
      professorId: number
      observacao: string | null
    }, ExtArgs["result"]["nota"]>
    composites: {}
  }

  type NotaGetPayload<S extends boolean | null | undefined | NotaDefaultArgs> = $Result.GetResult<Prisma.$NotaPayload, S>

  type NotaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotaCountAggregateInputType | true
    }

  export interface NotaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Nota'], meta: { name: 'Nota' } }
    /**
     * Find zero or one Nota that matches the filter.
     * @param {NotaFindUniqueArgs} args - Arguments to find a Nota
     * @example
     * // Get one Nota
     * const nota = await prisma.nota.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotaFindUniqueArgs>(args: SelectSubset<T, NotaFindUniqueArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Nota that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotaFindUniqueOrThrowArgs} args - Arguments to find a Nota
     * @example
     * // Get one Nota
     * const nota = await prisma.nota.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotaFindUniqueOrThrowArgs>(args: SelectSubset<T, NotaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Nota that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFindFirstArgs} args - Arguments to find a Nota
     * @example
     * // Get one Nota
     * const nota = await prisma.nota.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotaFindFirstArgs>(args?: SelectSubset<T, NotaFindFirstArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Nota that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFindFirstOrThrowArgs} args - Arguments to find a Nota
     * @example
     * // Get one Nota
     * const nota = await prisma.nota.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotaFindFirstOrThrowArgs>(args?: SelectSubset<T, NotaFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notas
     * const notas = await prisma.nota.findMany()
     * 
     * // Get first 10 Notas
     * const notas = await prisma.nota.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notaWithIdOnly = await prisma.nota.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NotaFindManyArgs>(args?: SelectSubset<T, NotaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Nota.
     * @param {NotaCreateArgs} args - Arguments to create a Nota.
     * @example
     * // Create one Nota
     * const Nota = await prisma.nota.create({
     *   data: {
     *     // ... data to create a Nota
     *   }
     * })
     * 
     */
    create<T extends NotaCreateArgs>(args: SelectSubset<T, NotaCreateArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notas.
     * @param {NotaCreateManyArgs} args - Arguments to create many Notas.
     * @example
     * // Create many Notas
     * const nota = await prisma.nota.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotaCreateManyArgs>(args?: SelectSubset<T, NotaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Notas and returns the data saved in the database.
     * @param {NotaCreateManyAndReturnArgs} args - Arguments to create many Notas.
     * @example
     * // Create many Notas
     * const nota = await prisma.nota.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Notas and only return the `id`
     * const notaWithIdOnly = await prisma.nota.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotaCreateManyAndReturnArgs>(args?: SelectSubset<T, NotaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Nota.
     * @param {NotaDeleteArgs} args - Arguments to delete one Nota.
     * @example
     * // Delete one Nota
     * const Nota = await prisma.nota.delete({
     *   where: {
     *     // ... filter to delete one Nota
     *   }
     * })
     * 
     */
    delete<T extends NotaDeleteArgs>(args: SelectSubset<T, NotaDeleteArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Nota.
     * @param {NotaUpdateArgs} args - Arguments to update one Nota.
     * @example
     * // Update one Nota
     * const nota = await prisma.nota.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotaUpdateArgs>(args: SelectSubset<T, NotaUpdateArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notas.
     * @param {NotaDeleteManyArgs} args - Arguments to filter Notas to delete.
     * @example
     * // Delete a few Notas
     * const { count } = await prisma.nota.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotaDeleteManyArgs>(args?: SelectSubset<T, NotaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notas
     * const nota = await prisma.nota.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotaUpdateManyArgs>(args: SelectSubset<T, NotaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notas and returns the data updated in the database.
     * @param {NotaUpdateManyAndReturnArgs} args - Arguments to update many Notas.
     * @example
     * // Update many Notas
     * const nota = await prisma.nota.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Notas and only return the `id`
     * const notaWithIdOnly = await prisma.nota.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends NotaUpdateManyAndReturnArgs>(args: SelectSubset<T, NotaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Nota.
     * @param {NotaUpsertArgs} args - Arguments to update or create a Nota.
     * @example
     * // Update or create a Nota
     * const nota = await prisma.nota.upsert({
     *   create: {
     *     // ... data to create a Nota
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Nota we want to update
     *   }
     * })
     */
    upsert<T extends NotaUpsertArgs>(args: SelectSubset<T, NotaUpsertArgs<ExtArgs>>): Prisma__NotaClient<$Result.GetResult<Prisma.$NotaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaCountArgs} args - Arguments to filter Notas to count.
     * @example
     * // Count the number of Notas
     * const count = await prisma.nota.count({
     *   where: {
     *     // ... the filter for the Notas we want to count
     *   }
     * })
    **/
    count<T extends NotaCountArgs>(
      args?: Subset<T, NotaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Nota.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotaAggregateArgs>(args: Subset<T, NotaAggregateArgs>): Prisma.PrismaPromise<GetNotaAggregateType<T>>

    /**
     * Group by Nota.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotaGroupByArgs['orderBy'] }
        : { orderBy?: NotaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Nota model
   */
  readonly fields: NotaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Nota.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    aluno<T extends AlunoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AlunoDefaultArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    turma<T extends TurmaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmaDefaultArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Nota model
   */
  interface NotaFieldRefs {
    readonly id: FieldRef<"Nota", 'Int'>
    readonly alunoId: FieldRef<"Nota", 'Int'>
    readonly turmaId: FieldRef<"Nota", 'Int'>
    readonly disciplina: FieldRef<"Nota", 'String'>
    readonly bimestre: FieldRef<"Nota", 'Int'>
    readonly valor: FieldRef<"Nota", 'Decimal'>
    readonly peso: FieldRef<"Nota", 'Decimal'>
    readonly dataLancamento: FieldRef<"Nota", 'DateTime'>
    readonly professorId: FieldRef<"Nota", 'Int'>
    readonly observacao: FieldRef<"Nota", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Nota findUnique
   */
  export type NotaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter, which Nota to fetch.
     */
    where: NotaWhereUniqueInput
  }

  /**
   * Nota findUniqueOrThrow
   */
  export type NotaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter, which Nota to fetch.
     */
    where: NotaWhereUniqueInput
  }

  /**
   * Nota findFirst
   */
  export type NotaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter, which Nota to fetch.
     */
    where?: NotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notas to fetch.
     */
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notas.
     */
    cursor?: NotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notas.
     */
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Nota findFirstOrThrow
   */
  export type NotaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter, which Nota to fetch.
     */
    where?: NotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notas to fetch.
     */
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notas.
     */
    cursor?: NotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notas.
     */
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Nota findMany
   */
  export type NotaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter, which Notas to fetch.
     */
    where?: NotaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notas to fetch.
     */
    orderBy?: NotaOrderByWithRelationInput | NotaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Notas.
     */
    cursor?: NotaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notas.
     */
    distinct?: NotaScalarFieldEnum | NotaScalarFieldEnum[]
  }

  /**
   * Nota create
   */
  export type NotaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * The data needed to create a Nota.
     */
    data: XOR<NotaCreateInput, NotaUncheckedCreateInput>
  }

  /**
   * Nota createMany
   */
  export type NotaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Notas.
     */
    data: NotaCreateManyInput | NotaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Nota createManyAndReturn
   */
  export type NotaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * The data used to create many Notas.
     */
    data: NotaCreateManyInput | NotaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Nota update
   */
  export type NotaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * The data needed to update a Nota.
     */
    data: XOR<NotaUpdateInput, NotaUncheckedUpdateInput>
    /**
     * Choose, which Nota to update.
     */
    where: NotaWhereUniqueInput
  }

  /**
   * Nota updateMany
   */
  export type NotaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Notas.
     */
    data: XOR<NotaUpdateManyMutationInput, NotaUncheckedUpdateManyInput>
    /**
     * Filter which Notas to update
     */
    where?: NotaWhereInput
    /**
     * Limit how many Notas to update.
     */
    limit?: number
  }

  /**
   * Nota updateManyAndReturn
   */
  export type NotaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * The data used to update Notas.
     */
    data: XOR<NotaUpdateManyMutationInput, NotaUncheckedUpdateManyInput>
    /**
     * Filter which Notas to update
     */
    where?: NotaWhereInput
    /**
     * Limit how many Notas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Nota upsert
   */
  export type NotaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * The filter to search for the Nota to update in case it exists.
     */
    where: NotaWhereUniqueInput
    /**
     * In case the Nota found by the `where` argument doesn't exist, create a new Nota with this data.
     */
    create: XOR<NotaCreateInput, NotaUncheckedCreateInput>
    /**
     * In case the Nota was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotaUpdateInput, NotaUncheckedUpdateInput>
  }

  /**
   * Nota delete
   */
  export type NotaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
    /**
     * Filter which Nota to delete.
     */
    where: NotaWhereUniqueInput
  }

  /**
   * Nota deleteMany
   */
  export type NotaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notas to delete
     */
    where?: NotaWhereInput
    /**
     * Limit how many Notas to delete.
     */
    limit?: number
  }

  /**
   * Nota without action
   */
  export type NotaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nota
     */
    select?: NotaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nota
     */
    omit?: NotaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotaInclude<ExtArgs> | null
  }


  /**
   * Model Funcionario
   */

  export type AggregateFuncionario = {
    _count: FuncionarioCountAggregateOutputType | null
    _avg: FuncionarioAvgAggregateOutputType | null
    _sum: FuncionarioSumAggregateOutputType | null
    _min: FuncionarioMinAggregateOutputType | null
    _max: FuncionarioMaxAggregateOutputType | null
  }

  export type FuncionarioAvgAggregateOutputType = {
    id: number | null
    salario: Decimal | null
  }

  export type FuncionarioSumAggregateOutputType = {
    id: number | null
    salario: Decimal | null
  }

  export type FuncionarioMinAggregateOutputType = {
    id: number | null
    nome: string | null
    email: string | null
    telefone: string | null
    nif: string | null
    dataNascimento: Date | null
    cargo: string | null
    departamento: string | null
    salario: Decimal | null
    dataAdmissao: Date | null
    dataDemissao: Date | null
    ativo: boolean | null
    role: $Enums.RhRole | null
    formacao: string | null
    especialidade: string | null
    observacao: string | null
  }

  export type FuncionarioMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    email: string | null
    telefone: string | null
    nif: string | null
    dataNascimento: Date | null
    cargo: string | null
    departamento: string | null
    salario: Decimal | null
    dataAdmissao: Date | null
    dataDemissao: Date | null
    ativo: boolean | null
    role: $Enums.RhRole | null
    formacao: string | null
    especialidade: string | null
    observacao: string | null
  }

  export type FuncionarioCountAggregateOutputType = {
    id: number
    nome: number
    email: number
    telefone: number
    nif: number
    dataNascimento: number
    cargo: number
    departamento: number
    salario: number
    dataAdmissao: number
    dataDemissao: number
    ativo: number
    role: number
    formacao: number
    especialidade: number
    observacao: number
    _all: number
  }


  export type FuncionarioAvgAggregateInputType = {
    id?: true
    salario?: true
  }

  export type FuncionarioSumAggregateInputType = {
    id?: true
    salario?: true
  }

  export type FuncionarioMinAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    telefone?: true
    nif?: true
    dataNascimento?: true
    cargo?: true
    departamento?: true
    salario?: true
    dataAdmissao?: true
    dataDemissao?: true
    ativo?: true
    role?: true
    formacao?: true
    especialidade?: true
    observacao?: true
  }

  export type FuncionarioMaxAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    telefone?: true
    nif?: true
    dataNascimento?: true
    cargo?: true
    departamento?: true
    salario?: true
    dataAdmissao?: true
    dataDemissao?: true
    ativo?: true
    role?: true
    formacao?: true
    especialidade?: true
    observacao?: true
  }

  export type FuncionarioCountAggregateInputType = {
    id?: true
    nome?: true
    email?: true
    telefone?: true
    nif?: true
    dataNascimento?: true
    cargo?: true
    departamento?: true
    salario?: true
    dataAdmissao?: true
    dataDemissao?: true
    ativo?: true
    role?: true
    formacao?: true
    especialidade?: true
    observacao?: true
    _all?: true
  }

  export type FuncionarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Funcionario to aggregate.
     */
    where?: FuncionarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Funcionarios to fetch.
     */
    orderBy?: FuncionarioOrderByWithRelationInput | FuncionarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FuncionarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Funcionarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Funcionarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Funcionarios
    **/
    _count?: true | FuncionarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FuncionarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FuncionarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FuncionarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FuncionarioMaxAggregateInputType
  }

  export type GetFuncionarioAggregateType<T extends FuncionarioAggregateArgs> = {
        [P in keyof T & keyof AggregateFuncionario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFuncionario[P]>
      : GetScalarType<T[P], AggregateFuncionario[P]>
  }




  export type FuncionarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuncionarioWhereInput
    orderBy?: FuncionarioOrderByWithAggregationInput | FuncionarioOrderByWithAggregationInput[]
    by: FuncionarioScalarFieldEnum[] | FuncionarioScalarFieldEnum
    having?: FuncionarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FuncionarioCountAggregateInputType | true
    _avg?: FuncionarioAvgAggregateInputType
    _sum?: FuncionarioSumAggregateInputType
    _min?: FuncionarioMinAggregateInputType
    _max?: FuncionarioMaxAggregateInputType
  }

  export type FuncionarioGroupByOutputType = {
    id: number
    nome: string
    email: string
    telefone: string
    nif: string
    dataNascimento: Date
    cargo: string
    departamento: string
    salario: Decimal
    dataAdmissao: Date
    dataDemissao: Date | null
    ativo: boolean
    role: $Enums.RhRole
    formacao: string | null
    especialidade: string | null
    observacao: string | null
    _count: FuncionarioCountAggregateOutputType | null
    _avg: FuncionarioAvgAggregateOutputType | null
    _sum: FuncionarioSumAggregateOutputType | null
    _min: FuncionarioMinAggregateOutputType | null
    _max: FuncionarioMaxAggregateOutputType | null
  }

  type GetFuncionarioGroupByPayload<T extends FuncionarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FuncionarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FuncionarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FuncionarioGroupByOutputType[P]>
            : GetScalarType<T[P], FuncionarioGroupByOutputType[P]>
        }
      >
    >


  export type FuncionarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    telefone?: boolean
    nif?: boolean
    dataNascimento?: boolean
    cargo?: boolean
    departamento?: boolean
    salario?: boolean
    dataAdmissao?: boolean
    dataDemissao?: boolean
    ativo?: boolean
    role?: boolean
    formacao?: boolean
    especialidade?: boolean
    observacao?: boolean
  }, ExtArgs["result"]["funcionario"]>

  export type FuncionarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    telefone?: boolean
    nif?: boolean
    dataNascimento?: boolean
    cargo?: boolean
    departamento?: boolean
    salario?: boolean
    dataAdmissao?: boolean
    dataDemissao?: boolean
    ativo?: boolean
    role?: boolean
    formacao?: boolean
    especialidade?: boolean
    observacao?: boolean
  }, ExtArgs["result"]["funcionario"]>

  export type FuncionarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    email?: boolean
    telefone?: boolean
    nif?: boolean
    dataNascimento?: boolean
    cargo?: boolean
    departamento?: boolean
    salario?: boolean
    dataAdmissao?: boolean
    dataDemissao?: boolean
    ativo?: boolean
    role?: boolean
    formacao?: boolean
    especialidade?: boolean
    observacao?: boolean
  }, ExtArgs["result"]["funcionario"]>

  export type FuncionarioSelectScalar = {
    id?: boolean
    nome?: boolean
    email?: boolean
    telefone?: boolean
    nif?: boolean
    dataNascimento?: boolean
    cargo?: boolean
    departamento?: boolean
    salario?: boolean
    dataAdmissao?: boolean
    dataDemissao?: boolean
    ativo?: boolean
    role?: boolean
    formacao?: boolean
    especialidade?: boolean
    observacao?: boolean
  }

  export type FuncionarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "email" | "telefone" | "nif" | "dataNascimento" | "cargo" | "departamento" | "salario" | "dataAdmissao" | "dataDemissao" | "ativo" | "role" | "formacao" | "especialidade" | "observacao", ExtArgs["result"]["funcionario"]>

  export type $FuncionarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Funcionario"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      email: string
      telefone: string
      nif: string
      dataNascimento: Date
      cargo: string
      departamento: string
      salario: Prisma.Decimal
      dataAdmissao: Date
      dataDemissao: Date | null
      ativo: boolean
      role: $Enums.RhRole
      formacao: string | null
      especialidade: string | null
      observacao: string | null
    }, ExtArgs["result"]["funcionario"]>
    composites: {}
  }

  type FuncionarioGetPayload<S extends boolean | null | undefined | FuncionarioDefaultArgs> = $Result.GetResult<Prisma.$FuncionarioPayload, S>

  type FuncionarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FuncionarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FuncionarioCountAggregateInputType | true
    }

  export interface FuncionarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Funcionario'], meta: { name: 'Funcionario' } }
    /**
     * Find zero or one Funcionario that matches the filter.
     * @param {FuncionarioFindUniqueArgs} args - Arguments to find a Funcionario
     * @example
     * // Get one Funcionario
     * const funcionario = await prisma.funcionario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FuncionarioFindUniqueArgs>(args: SelectSubset<T, FuncionarioFindUniqueArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Funcionario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FuncionarioFindUniqueOrThrowArgs} args - Arguments to find a Funcionario
     * @example
     * // Get one Funcionario
     * const funcionario = await prisma.funcionario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FuncionarioFindUniqueOrThrowArgs>(args: SelectSubset<T, FuncionarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Funcionario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioFindFirstArgs} args - Arguments to find a Funcionario
     * @example
     * // Get one Funcionario
     * const funcionario = await prisma.funcionario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FuncionarioFindFirstArgs>(args?: SelectSubset<T, FuncionarioFindFirstArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Funcionario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioFindFirstOrThrowArgs} args - Arguments to find a Funcionario
     * @example
     * // Get one Funcionario
     * const funcionario = await prisma.funcionario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FuncionarioFindFirstOrThrowArgs>(args?: SelectSubset<T, FuncionarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Funcionarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Funcionarios
     * const funcionarios = await prisma.funcionario.findMany()
     * 
     * // Get first 10 Funcionarios
     * const funcionarios = await prisma.funcionario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const funcionarioWithIdOnly = await prisma.funcionario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FuncionarioFindManyArgs>(args?: SelectSubset<T, FuncionarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Funcionario.
     * @param {FuncionarioCreateArgs} args - Arguments to create a Funcionario.
     * @example
     * // Create one Funcionario
     * const Funcionario = await prisma.funcionario.create({
     *   data: {
     *     // ... data to create a Funcionario
     *   }
     * })
     * 
     */
    create<T extends FuncionarioCreateArgs>(args: SelectSubset<T, FuncionarioCreateArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Funcionarios.
     * @param {FuncionarioCreateManyArgs} args - Arguments to create many Funcionarios.
     * @example
     * // Create many Funcionarios
     * const funcionario = await prisma.funcionario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FuncionarioCreateManyArgs>(args?: SelectSubset<T, FuncionarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Funcionarios and returns the data saved in the database.
     * @param {FuncionarioCreateManyAndReturnArgs} args - Arguments to create many Funcionarios.
     * @example
     * // Create many Funcionarios
     * const funcionario = await prisma.funcionario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Funcionarios and only return the `id`
     * const funcionarioWithIdOnly = await prisma.funcionario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FuncionarioCreateManyAndReturnArgs>(args?: SelectSubset<T, FuncionarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Funcionario.
     * @param {FuncionarioDeleteArgs} args - Arguments to delete one Funcionario.
     * @example
     * // Delete one Funcionario
     * const Funcionario = await prisma.funcionario.delete({
     *   where: {
     *     // ... filter to delete one Funcionario
     *   }
     * })
     * 
     */
    delete<T extends FuncionarioDeleteArgs>(args: SelectSubset<T, FuncionarioDeleteArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Funcionario.
     * @param {FuncionarioUpdateArgs} args - Arguments to update one Funcionario.
     * @example
     * // Update one Funcionario
     * const funcionario = await prisma.funcionario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FuncionarioUpdateArgs>(args: SelectSubset<T, FuncionarioUpdateArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Funcionarios.
     * @param {FuncionarioDeleteManyArgs} args - Arguments to filter Funcionarios to delete.
     * @example
     * // Delete a few Funcionarios
     * const { count } = await prisma.funcionario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FuncionarioDeleteManyArgs>(args?: SelectSubset<T, FuncionarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Funcionarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Funcionarios
     * const funcionario = await prisma.funcionario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FuncionarioUpdateManyArgs>(args: SelectSubset<T, FuncionarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Funcionarios and returns the data updated in the database.
     * @param {FuncionarioUpdateManyAndReturnArgs} args - Arguments to update many Funcionarios.
     * @example
     * // Update many Funcionarios
     * const funcionario = await prisma.funcionario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Funcionarios and only return the `id`
     * const funcionarioWithIdOnly = await prisma.funcionario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FuncionarioUpdateManyAndReturnArgs>(args: SelectSubset<T, FuncionarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Funcionario.
     * @param {FuncionarioUpsertArgs} args - Arguments to update or create a Funcionario.
     * @example
     * // Update or create a Funcionario
     * const funcionario = await prisma.funcionario.upsert({
     *   create: {
     *     // ... data to create a Funcionario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Funcionario we want to update
     *   }
     * })
     */
    upsert<T extends FuncionarioUpsertArgs>(args: SelectSubset<T, FuncionarioUpsertArgs<ExtArgs>>): Prisma__FuncionarioClient<$Result.GetResult<Prisma.$FuncionarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Funcionarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioCountArgs} args - Arguments to filter Funcionarios to count.
     * @example
     * // Count the number of Funcionarios
     * const count = await prisma.funcionario.count({
     *   where: {
     *     // ... the filter for the Funcionarios we want to count
     *   }
     * })
    **/
    count<T extends FuncionarioCountArgs>(
      args?: Subset<T, FuncionarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FuncionarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Funcionario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FuncionarioAggregateArgs>(args: Subset<T, FuncionarioAggregateArgs>): Prisma.PrismaPromise<GetFuncionarioAggregateType<T>>

    /**
     * Group by Funcionario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuncionarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FuncionarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FuncionarioGroupByArgs['orderBy'] }
        : { orderBy?: FuncionarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FuncionarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFuncionarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Funcionario model
   */
  readonly fields: FuncionarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Funcionario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FuncionarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Funcionario model
   */
  interface FuncionarioFieldRefs {
    readonly id: FieldRef<"Funcionario", 'Int'>
    readonly nome: FieldRef<"Funcionario", 'String'>
    readonly email: FieldRef<"Funcionario", 'String'>
    readonly telefone: FieldRef<"Funcionario", 'String'>
    readonly nif: FieldRef<"Funcionario", 'String'>
    readonly dataNascimento: FieldRef<"Funcionario", 'DateTime'>
    readonly cargo: FieldRef<"Funcionario", 'String'>
    readonly departamento: FieldRef<"Funcionario", 'String'>
    readonly salario: FieldRef<"Funcionario", 'Decimal'>
    readonly dataAdmissao: FieldRef<"Funcionario", 'DateTime'>
    readonly dataDemissao: FieldRef<"Funcionario", 'DateTime'>
    readonly ativo: FieldRef<"Funcionario", 'Boolean'>
    readonly role: FieldRef<"Funcionario", 'RhRole'>
    readonly formacao: FieldRef<"Funcionario", 'String'>
    readonly especialidade: FieldRef<"Funcionario", 'String'>
    readonly observacao: FieldRef<"Funcionario", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Funcionario findUnique
   */
  export type FuncionarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter, which Funcionario to fetch.
     */
    where: FuncionarioWhereUniqueInput
  }

  /**
   * Funcionario findUniqueOrThrow
   */
  export type FuncionarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter, which Funcionario to fetch.
     */
    where: FuncionarioWhereUniqueInput
  }

  /**
   * Funcionario findFirst
   */
  export type FuncionarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter, which Funcionario to fetch.
     */
    where?: FuncionarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Funcionarios to fetch.
     */
    orderBy?: FuncionarioOrderByWithRelationInput | FuncionarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Funcionarios.
     */
    cursor?: FuncionarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Funcionarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Funcionarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Funcionarios.
     */
    distinct?: FuncionarioScalarFieldEnum | FuncionarioScalarFieldEnum[]
  }

  /**
   * Funcionario findFirstOrThrow
   */
  export type FuncionarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter, which Funcionario to fetch.
     */
    where?: FuncionarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Funcionarios to fetch.
     */
    orderBy?: FuncionarioOrderByWithRelationInput | FuncionarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Funcionarios.
     */
    cursor?: FuncionarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Funcionarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Funcionarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Funcionarios.
     */
    distinct?: FuncionarioScalarFieldEnum | FuncionarioScalarFieldEnum[]
  }

  /**
   * Funcionario findMany
   */
  export type FuncionarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter, which Funcionarios to fetch.
     */
    where?: FuncionarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Funcionarios to fetch.
     */
    orderBy?: FuncionarioOrderByWithRelationInput | FuncionarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Funcionarios.
     */
    cursor?: FuncionarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Funcionarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Funcionarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Funcionarios.
     */
    distinct?: FuncionarioScalarFieldEnum | FuncionarioScalarFieldEnum[]
  }

  /**
   * Funcionario create
   */
  export type FuncionarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * The data needed to create a Funcionario.
     */
    data: XOR<FuncionarioCreateInput, FuncionarioUncheckedCreateInput>
  }

  /**
   * Funcionario createMany
   */
  export type FuncionarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Funcionarios.
     */
    data: FuncionarioCreateManyInput | FuncionarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Funcionario createManyAndReturn
   */
  export type FuncionarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * The data used to create many Funcionarios.
     */
    data: FuncionarioCreateManyInput | FuncionarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Funcionario update
   */
  export type FuncionarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * The data needed to update a Funcionario.
     */
    data: XOR<FuncionarioUpdateInput, FuncionarioUncheckedUpdateInput>
    /**
     * Choose, which Funcionario to update.
     */
    where: FuncionarioWhereUniqueInput
  }

  /**
   * Funcionario updateMany
   */
  export type FuncionarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Funcionarios.
     */
    data: XOR<FuncionarioUpdateManyMutationInput, FuncionarioUncheckedUpdateManyInput>
    /**
     * Filter which Funcionarios to update
     */
    where?: FuncionarioWhereInput
    /**
     * Limit how many Funcionarios to update.
     */
    limit?: number
  }

  /**
   * Funcionario updateManyAndReturn
   */
  export type FuncionarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * The data used to update Funcionarios.
     */
    data: XOR<FuncionarioUpdateManyMutationInput, FuncionarioUncheckedUpdateManyInput>
    /**
     * Filter which Funcionarios to update
     */
    where?: FuncionarioWhereInput
    /**
     * Limit how many Funcionarios to update.
     */
    limit?: number
  }

  /**
   * Funcionario upsert
   */
  export type FuncionarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * The filter to search for the Funcionario to update in case it exists.
     */
    where: FuncionarioWhereUniqueInput
    /**
     * In case the Funcionario found by the `where` argument doesn't exist, create a new Funcionario with this data.
     */
    create: XOR<FuncionarioCreateInput, FuncionarioUncheckedCreateInput>
    /**
     * In case the Funcionario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FuncionarioUpdateInput, FuncionarioUncheckedUpdateInput>
  }

  /**
   * Funcionario delete
   */
  export type FuncionarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
    /**
     * Filter which Funcionario to delete.
     */
    where: FuncionarioWhereUniqueInput
  }

  /**
   * Funcionario deleteMany
   */
  export type FuncionarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Funcionarios to delete
     */
    where?: FuncionarioWhereInput
    /**
     * Limit how many Funcionarios to delete.
     */
    limit?: number
  }

  /**
   * Funcionario without action
   */
  export type FuncionarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Funcionario
     */
    select?: FuncionarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Funcionario
     */
    omit?: FuncionarioOmit<ExtArgs> | null
  }


  /**
   * Model Disciplina
   */

  export type AggregateDisciplina = {
    _count: DisciplinaCountAggregateOutputType | null
    _avg: DisciplinaAvgAggregateOutputType | null
    _sum: DisciplinaSumAggregateOutputType | null
    _min: DisciplinaMinAggregateOutputType | null
    _max: DisciplinaMaxAggregateOutputType | null
  }

  export type DisciplinaAvgAggregateOutputType = {
    id: number | null
    cargaHoraria: number | null
  }

  export type DisciplinaSumAggregateOutputType = {
    id: number | null
    cargaHoraria: number | null
  }

  export type DisciplinaMinAggregateOutputType = {
    id: number | null
    nome: string | null
    codigo: string | null
    descricao: string | null
    cargaHoraria: number | null
    ativo: boolean | null
    dataCriacao: Date | null
  }

  export type DisciplinaMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    codigo: string | null
    descricao: string | null
    cargaHoraria: number | null
    ativo: boolean | null
    dataCriacao: Date | null
  }

  export type DisciplinaCountAggregateOutputType = {
    id: number
    nome: number
    codigo: number
    descricao: number
    cargaHoraria: number
    ativo: number
    dataCriacao: number
    _all: number
  }


  export type DisciplinaAvgAggregateInputType = {
    id?: true
    cargaHoraria?: true
  }

  export type DisciplinaSumAggregateInputType = {
    id?: true
    cargaHoraria?: true
  }

  export type DisciplinaMinAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    descricao?: true
    cargaHoraria?: true
    ativo?: true
    dataCriacao?: true
  }

  export type DisciplinaMaxAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    descricao?: true
    cargaHoraria?: true
    ativo?: true
    dataCriacao?: true
  }

  export type DisciplinaCountAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    descricao?: true
    cargaHoraria?: true
    ativo?: true
    dataCriacao?: true
    _all?: true
  }

  export type DisciplinaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Disciplina to aggregate.
     */
    where?: DisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disciplinas to fetch.
     */
    orderBy?: DisciplinaOrderByWithRelationInput | DisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Disciplinas
    **/
    _count?: true | DisciplinaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DisciplinaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DisciplinaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DisciplinaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DisciplinaMaxAggregateInputType
  }

  export type GetDisciplinaAggregateType<T extends DisciplinaAggregateArgs> = {
        [P in keyof T & keyof AggregateDisciplina]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDisciplina[P]>
      : GetScalarType<T[P], AggregateDisciplina[P]>
  }




  export type DisciplinaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DisciplinaWhereInput
    orderBy?: DisciplinaOrderByWithAggregationInput | DisciplinaOrderByWithAggregationInput[]
    by: DisciplinaScalarFieldEnum[] | DisciplinaScalarFieldEnum
    having?: DisciplinaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DisciplinaCountAggregateInputType | true
    _avg?: DisciplinaAvgAggregateInputType
    _sum?: DisciplinaSumAggregateInputType
    _min?: DisciplinaMinAggregateInputType
    _max?: DisciplinaMaxAggregateInputType
  }

  export type DisciplinaGroupByOutputType = {
    id: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo: boolean
    dataCriacao: Date
    _count: DisciplinaCountAggregateOutputType | null
    _avg: DisciplinaAvgAggregateOutputType | null
    _sum: DisciplinaSumAggregateOutputType | null
    _min: DisciplinaMinAggregateOutputType | null
    _max: DisciplinaMaxAggregateOutputType | null
  }

  type GetDisciplinaGroupByPayload<T extends DisciplinaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DisciplinaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DisciplinaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DisciplinaGroupByOutputType[P]>
            : GetScalarType<T[P], DisciplinaGroupByOutputType[P]>
        }
      >
    >


  export type DisciplinaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    descricao?: boolean
    cargaHoraria?: boolean
    ativo?: boolean
    dataCriacao?: boolean
    professores?: boolean | Disciplina$professoresArgs<ExtArgs>
    planejamentos?: boolean | Disciplina$planejamentosArgs<ExtArgs>
    faltas?: boolean | Disciplina$faltasArgs<ExtArgs>
    _count?: boolean | DisciplinaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["disciplina"]>

  export type DisciplinaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    descricao?: boolean
    cargaHoraria?: boolean
    ativo?: boolean
    dataCriacao?: boolean
  }, ExtArgs["result"]["disciplina"]>

  export type DisciplinaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    descricao?: boolean
    cargaHoraria?: boolean
    ativo?: boolean
    dataCriacao?: boolean
  }, ExtArgs["result"]["disciplina"]>

  export type DisciplinaSelectScalar = {
    id?: boolean
    nome?: boolean
    codigo?: boolean
    descricao?: boolean
    cargaHoraria?: boolean
    ativo?: boolean
    dataCriacao?: boolean
  }

  export type DisciplinaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "codigo" | "descricao" | "cargaHoraria" | "ativo" | "dataCriacao", ExtArgs["result"]["disciplina"]>
  export type DisciplinaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professores?: boolean | Disciplina$professoresArgs<ExtArgs>
    planejamentos?: boolean | Disciplina$planejamentosArgs<ExtArgs>
    faltas?: boolean | Disciplina$faltasArgs<ExtArgs>
    _count?: boolean | DisciplinaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DisciplinaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type DisciplinaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DisciplinaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Disciplina"
    objects: {
      professores: Prisma.$ProfessorDisciplinaPayload<ExtArgs>[]
      planejamentos: Prisma.$PlanejamentoPayload<ExtArgs>[]
      faltas: Prisma.$FaltaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      codigo: string
      descricao: string
      cargaHoraria: number
      ativo: boolean
      dataCriacao: Date
    }, ExtArgs["result"]["disciplina"]>
    composites: {}
  }

  type DisciplinaGetPayload<S extends boolean | null | undefined | DisciplinaDefaultArgs> = $Result.GetResult<Prisma.$DisciplinaPayload, S>

  type DisciplinaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DisciplinaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DisciplinaCountAggregateInputType | true
    }

  export interface DisciplinaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Disciplina'], meta: { name: 'Disciplina' } }
    /**
     * Find zero or one Disciplina that matches the filter.
     * @param {DisciplinaFindUniqueArgs} args - Arguments to find a Disciplina
     * @example
     * // Get one Disciplina
     * const disciplina = await prisma.disciplina.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DisciplinaFindUniqueArgs>(args: SelectSubset<T, DisciplinaFindUniqueArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Disciplina that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DisciplinaFindUniqueOrThrowArgs} args - Arguments to find a Disciplina
     * @example
     * // Get one Disciplina
     * const disciplina = await prisma.disciplina.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DisciplinaFindUniqueOrThrowArgs>(args: SelectSubset<T, DisciplinaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Disciplina that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaFindFirstArgs} args - Arguments to find a Disciplina
     * @example
     * // Get one Disciplina
     * const disciplina = await prisma.disciplina.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DisciplinaFindFirstArgs>(args?: SelectSubset<T, DisciplinaFindFirstArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Disciplina that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaFindFirstOrThrowArgs} args - Arguments to find a Disciplina
     * @example
     * // Get one Disciplina
     * const disciplina = await prisma.disciplina.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DisciplinaFindFirstOrThrowArgs>(args?: SelectSubset<T, DisciplinaFindFirstOrThrowArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Disciplinas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Disciplinas
     * const disciplinas = await prisma.disciplina.findMany()
     * 
     * // Get first 10 Disciplinas
     * const disciplinas = await prisma.disciplina.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const disciplinaWithIdOnly = await prisma.disciplina.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DisciplinaFindManyArgs>(args?: SelectSubset<T, DisciplinaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Disciplina.
     * @param {DisciplinaCreateArgs} args - Arguments to create a Disciplina.
     * @example
     * // Create one Disciplina
     * const Disciplina = await prisma.disciplina.create({
     *   data: {
     *     // ... data to create a Disciplina
     *   }
     * })
     * 
     */
    create<T extends DisciplinaCreateArgs>(args: SelectSubset<T, DisciplinaCreateArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Disciplinas.
     * @param {DisciplinaCreateManyArgs} args - Arguments to create many Disciplinas.
     * @example
     * // Create many Disciplinas
     * const disciplina = await prisma.disciplina.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DisciplinaCreateManyArgs>(args?: SelectSubset<T, DisciplinaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Disciplinas and returns the data saved in the database.
     * @param {DisciplinaCreateManyAndReturnArgs} args - Arguments to create many Disciplinas.
     * @example
     * // Create many Disciplinas
     * const disciplina = await prisma.disciplina.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Disciplinas and only return the `id`
     * const disciplinaWithIdOnly = await prisma.disciplina.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DisciplinaCreateManyAndReturnArgs>(args?: SelectSubset<T, DisciplinaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Disciplina.
     * @param {DisciplinaDeleteArgs} args - Arguments to delete one Disciplina.
     * @example
     * // Delete one Disciplina
     * const Disciplina = await prisma.disciplina.delete({
     *   where: {
     *     // ... filter to delete one Disciplina
     *   }
     * })
     * 
     */
    delete<T extends DisciplinaDeleteArgs>(args: SelectSubset<T, DisciplinaDeleteArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Disciplina.
     * @param {DisciplinaUpdateArgs} args - Arguments to update one Disciplina.
     * @example
     * // Update one Disciplina
     * const disciplina = await prisma.disciplina.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DisciplinaUpdateArgs>(args: SelectSubset<T, DisciplinaUpdateArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Disciplinas.
     * @param {DisciplinaDeleteManyArgs} args - Arguments to filter Disciplinas to delete.
     * @example
     * // Delete a few Disciplinas
     * const { count } = await prisma.disciplina.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DisciplinaDeleteManyArgs>(args?: SelectSubset<T, DisciplinaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Disciplinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Disciplinas
     * const disciplina = await prisma.disciplina.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DisciplinaUpdateManyArgs>(args: SelectSubset<T, DisciplinaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Disciplinas and returns the data updated in the database.
     * @param {DisciplinaUpdateManyAndReturnArgs} args - Arguments to update many Disciplinas.
     * @example
     * // Update many Disciplinas
     * const disciplina = await prisma.disciplina.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Disciplinas and only return the `id`
     * const disciplinaWithIdOnly = await prisma.disciplina.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DisciplinaUpdateManyAndReturnArgs>(args: SelectSubset<T, DisciplinaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Disciplina.
     * @param {DisciplinaUpsertArgs} args - Arguments to update or create a Disciplina.
     * @example
     * // Update or create a Disciplina
     * const disciplina = await prisma.disciplina.upsert({
     *   create: {
     *     // ... data to create a Disciplina
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Disciplina we want to update
     *   }
     * })
     */
    upsert<T extends DisciplinaUpsertArgs>(args: SelectSubset<T, DisciplinaUpsertArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Disciplinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaCountArgs} args - Arguments to filter Disciplinas to count.
     * @example
     * // Count the number of Disciplinas
     * const count = await prisma.disciplina.count({
     *   where: {
     *     // ... the filter for the Disciplinas we want to count
     *   }
     * })
    **/
    count<T extends DisciplinaCountArgs>(
      args?: Subset<T, DisciplinaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DisciplinaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Disciplina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DisciplinaAggregateArgs>(args: Subset<T, DisciplinaAggregateArgs>): Prisma.PrismaPromise<GetDisciplinaAggregateType<T>>

    /**
     * Group by Disciplina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisciplinaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DisciplinaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DisciplinaGroupByArgs['orderBy'] }
        : { orderBy?: DisciplinaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DisciplinaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDisciplinaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Disciplina model
   */
  readonly fields: DisciplinaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Disciplina.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DisciplinaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    professores<T extends Disciplina$professoresArgs<ExtArgs> = {}>(args?: Subset<T, Disciplina$professoresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    planejamentos<T extends Disciplina$planejamentosArgs<ExtArgs> = {}>(args?: Subset<T, Disciplina$planejamentosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    faltas<T extends Disciplina$faltasArgs<ExtArgs> = {}>(args?: Subset<T, Disciplina$faltasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Disciplina model
   */
  interface DisciplinaFieldRefs {
    readonly id: FieldRef<"Disciplina", 'Int'>
    readonly nome: FieldRef<"Disciplina", 'String'>
    readonly codigo: FieldRef<"Disciplina", 'String'>
    readonly descricao: FieldRef<"Disciplina", 'String'>
    readonly cargaHoraria: FieldRef<"Disciplina", 'Int'>
    readonly ativo: FieldRef<"Disciplina", 'Boolean'>
    readonly dataCriacao: FieldRef<"Disciplina", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Disciplina findUnique
   */
  export type DisciplinaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which Disciplina to fetch.
     */
    where: DisciplinaWhereUniqueInput
  }

  /**
   * Disciplina findUniqueOrThrow
   */
  export type DisciplinaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which Disciplina to fetch.
     */
    where: DisciplinaWhereUniqueInput
  }

  /**
   * Disciplina findFirst
   */
  export type DisciplinaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which Disciplina to fetch.
     */
    where?: DisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disciplinas to fetch.
     */
    orderBy?: DisciplinaOrderByWithRelationInput | DisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Disciplinas.
     */
    cursor?: DisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disciplinas.
     */
    distinct?: DisciplinaScalarFieldEnum | DisciplinaScalarFieldEnum[]
  }

  /**
   * Disciplina findFirstOrThrow
   */
  export type DisciplinaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which Disciplina to fetch.
     */
    where?: DisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disciplinas to fetch.
     */
    orderBy?: DisciplinaOrderByWithRelationInput | DisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Disciplinas.
     */
    cursor?: DisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disciplinas.
     */
    distinct?: DisciplinaScalarFieldEnum | DisciplinaScalarFieldEnum[]
  }

  /**
   * Disciplina findMany
   */
  export type DisciplinaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which Disciplinas to fetch.
     */
    where?: DisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disciplinas to fetch.
     */
    orderBy?: DisciplinaOrderByWithRelationInput | DisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Disciplinas.
     */
    cursor?: DisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disciplinas.
     */
    distinct?: DisciplinaScalarFieldEnum | DisciplinaScalarFieldEnum[]
  }

  /**
   * Disciplina create
   */
  export type DisciplinaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * The data needed to create a Disciplina.
     */
    data: XOR<DisciplinaCreateInput, DisciplinaUncheckedCreateInput>
  }

  /**
   * Disciplina createMany
   */
  export type DisciplinaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Disciplinas.
     */
    data: DisciplinaCreateManyInput | DisciplinaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Disciplina createManyAndReturn
   */
  export type DisciplinaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * The data used to create many Disciplinas.
     */
    data: DisciplinaCreateManyInput | DisciplinaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Disciplina update
   */
  export type DisciplinaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * The data needed to update a Disciplina.
     */
    data: XOR<DisciplinaUpdateInput, DisciplinaUncheckedUpdateInput>
    /**
     * Choose, which Disciplina to update.
     */
    where: DisciplinaWhereUniqueInput
  }

  /**
   * Disciplina updateMany
   */
  export type DisciplinaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Disciplinas.
     */
    data: XOR<DisciplinaUpdateManyMutationInput, DisciplinaUncheckedUpdateManyInput>
    /**
     * Filter which Disciplinas to update
     */
    where?: DisciplinaWhereInput
    /**
     * Limit how many Disciplinas to update.
     */
    limit?: number
  }

  /**
   * Disciplina updateManyAndReturn
   */
  export type DisciplinaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * The data used to update Disciplinas.
     */
    data: XOR<DisciplinaUpdateManyMutationInput, DisciplinaUncheckedUpdateManyInput>
    /**
     * Filter which Disciplinas to update
     */
    where?: DisciplinaWhereInput
    /**
     * Limit how many Disciplinas to update.
     */
    limit?: number
  }

  /**
   * Disciplina upsert
   */
  export type DisciplinaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * The filter to search for the Disciplina to update in case it exists.
     */
    where: DisciplinaWhereUniqueInput
    /**
     * In case the Disciplina found by the `where` argument doesn't exist, create a new Disciplina with this data.
     */
    create: XOR<DisciplinaCreateInput, DisciplinaUncheckedCreateInput>
    /**
     * In case the Disciplina was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DisciplinaUpdateInput, DisciplinaUncheckedUpdateInput>
  }

  /**
   * Disciplina delete
   */
  export type DisciplinaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
    /**
     * Filter which Disciplina to delete.
     */
    where: DisciplinaWhereUniqueInput
  }

  /**
   * Disciplina deleteMany
   */
  export type DisciplinaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Disciplinas to delete
     */
    where?: DisciplinaWhereInput
    /**
     * Limit how many Disciplinas to delete.
     */
    limit?: number
  }

  /**
   * Disciplina.professores
   */
  export type Disciplina$professoresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    where?: ProfessorDisciplinaWhereInput
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    cursor?: ProfessorDisciplinaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * Disciplina.planejamentos
   */
  export type Disciplina$planejamentosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    where?: PlanejamentoWhereInput
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    cursor?: PlanejamentoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Disciplina.faltas
   */
  export type Disciplina$faltasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    cursor?: FaltaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Disciplina without action
   */
  export type DisciplinaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Disciplina
     */
    select?: DisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Disciplina
     */
    omit?: DisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisciplinaInclude<ExtArgs> | null
  }


  /**
   * Model ProfessorDisciplina
   */

  export type AggregateProfessorDisciplina = {
    _count: ProfessorDisciplinaCountAggregateOutputType | null
    _avg: ProfessorDisciplinaAvgAggregateOutputType | null
    _sum: ProfessorDisciplinaSumAggregateOutputType | null
    _min: ProfessorDisciplinaMinAggregateOutputType | null
    _max: ProfessorDisciplinaMaxAggregateOutputType | null
  }

  export type ProfessorDisciplinaAvgAggregateOutputType = {
    professorId: number | null
    disciplinaId: number | null
    turmaId: number | null
    anoLetivo: number | null
  }

  export type ProfessorDisciplinaSumAggregateOutputType = {
    professorId: number | null
    disciplinaId: number | null
    turmaId: number | null
    anoLetivo: number | null
  }

  export type ProfessorDisciplinaMinAggregateOutputType = {
    professorId: number | null
    disciplinaId: number | null
    turmaId: number | null
    anoLetivo: number | null
  }

  export type ProfessorDisciplinaMaxAggregateOutputType = {
    professorId: number | null
    disciplinaId: number | null
    turmaId: number | null
    anoLetivo: number | null
  }

  export type ProfessorDisciplinaCountAggregateOutputType = {
    professorId: number
    disciplinaId: number
    turmaId: number
    anoLetivo: number
    _all: number
  }


  export type ProfessorDisciplinaAvgAggregateInputType = {
    professorId?: true
    disciplinaId?: true
    turmaId?: true
    anoLetivo?: true
  }

  export type ProfessorDisciplinaSumAggregateInputType = {
    professorId?: true
    disciplinaId?: true
    turmaId?: true
    anoLetivo?: true
  }

  export type ProfessorDisciplinaMinAggregateInputType = {
    professorId?: true
    disciplinaId?: true
    turmaId?: true
    anoLetivo?: true
  }

  export type ProfessorDisciplinaMaxAggregateInputType = {
    professorId?: true
    disciplinaId?: true
    turmaId?: true
    anoLetivo?: true
  }

  export type ProfessorDisciplinaCountAggregateInputType = {
    professorId?: true
    disciplinaId?: true
    turmaId?: true
    anoLetivo?: true
    _all?: true
  }

  export type ProfessorDisciplinaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProfessorDisciplina to aggregate.
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProfessorDisciplinas to fetch.
     */
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProfessorDisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProfessorDisciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProfessorDisciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProfessorDisciplinas
    **/
    _count?: true | ProfessorDisciplinaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProfessorDisciplinaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProfessorDisciplinaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProfessorDisciplinaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProfessorDisciplinaMaxAggregateInputType
  }

  export type GetProfessorDisciplinaAggregateType<T extends ProfessorDisciplinaAggregateArgs> = {
        [P in keyof T & keyof AggregateProfessorDisciplina]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProfessorDisciplina[P]>
      : GetScalarType<T[P], AggregateProfessorDisciplina[P]>
  }




  export type ProfessorDisciplinaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfessorDisciplinaWhereInput
    orderBy?: ProfessorDisciplinaOrderByWithAggregationInput | ProfessorDisciplinaOrderByWithAggregationInput[]
    by: ProfessorDisciplinaScalarFieldEnum[] | ProfessorDisciplinaScalarFieldEnum
    having?: ProfessorDisciplinaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProfessorDisciplinaCountAggregateInputType | true
    _avg?: ProfessorDisciplinaAvgAggregateInputType
    _sum?: ProfessorDisciplinaSumAggregateInputType
    _min?: ProfessorDisciplinaMinAggregateInputType
    _max?: ProfessorDisciplinaMaxAggregateInputType
  }

  export type ProfessorDisciplinaGroupByOutputType = {
    professorId: number
    disciplinaId: number
    turmaId: number
    anoLetivo: number
    _count: ProfessorDisciplinaCountAggregateOutputType | null
    _avg: ProfessorDisciplinaAvgAggregateOutputType | null
    _sum: ProfessorDisciplinaSumAggregateOutputType | null
    _min: ProfessorDisciplinaMinAggregateOutputType | null
    _max: ProfessorDisciplinaMaxAggregateOutputType | null
  }

  type GetProfessorDisciplinaGroupByPayload<T extends ProfessorDisciplinaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProfessorDisciplinaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProfessorDisciplinaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProfessorDisciplinaGroupByOutputType[P]>
            : GetScalarType<T[P], ProfessorDisciplinaGroupByOutputType[P]>
        }
      >
    >


  export type ProfessorDisciplinaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    professorId?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["professorDisciplina"]>

  export type ProfessorDisciplinaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    professorId?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["professorDisciplina"]>

  export type ProfessorDisciplinaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    professorId?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["professorDisciplina"]>

  export type ProfessorDisciplinaSelectScalar = {
    professorId?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    anoLetivo?: boolean
  }

  export type ProfessorDisciplinaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"professorId" | "disciplinaId" | "turmaId" | "anoLetivo", ExtArgs["result"]["professorDisciplina"]>
  export type ProfessorDisciplinaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }
  export type ProfessorDisciplinaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }
  export type ProfessorDisciplinaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
  }

  export type $ProfessorDisciplinaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProfessorDisciplina"
    objects: {
      professor: Prisma.$UsuarioPayload<ExtArgs>
      disciplina: Prisma.$DisciplinaPayload<ExtArgs>
      turma: Prisma.$TurmaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      professorId: number
      disciplinaId: number
      turmaId: number
      anoLetivo: number
    }, ExtArgs["result"]["professorDisciplina"]>
    composites: {}
  }

  type ProfessorDisciplinaGetPayload<S extends boolean | null | undefined | ProfessorDisciplinaDefaultArgs> = $Result.GetResult<Prisma.$ProfessorDisciplinaPayload, S>

  type ProfessorDisciplinaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProfessorDisciplinaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProfessorDisciplinaCountAggregateInputType | true
    }

  export interface ProfessorDisciplinaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProfessorDisciplina'], meta: { name: 'ProfessorDisciplina' } }
    /**
     * Find zero or one ProfessorDisciplina that matches the filter.
     * @param {ProfessorDisciplinaFindUniqueArgs} args - Arguments to find a ProfessorDisciplina
     * @example
     * // Get one ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProfessorDisciplinaFindUniqueArgs>(args: SelectSubset<T, ProfessorDisciplinaFindUniqueArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProfessorDisciplina that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProfessorDisciplinaFindUniqueOrThrowArgs} args - Arguments to find a ProfessorDisciplina
     * @example
     * // Get one ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProfessorDisciplinaFindUniqueOrThrowArgs>(args: SelectSubset<T, ProfessorDisciplinaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProfessorDisciplina that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaFindFirstArgs} args - Arguments to find a ProfessorDisciplina
     * @example
     * // Get one ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProfessorDisciplinaFindFirstArgs>(args?: SelectSubset<T, ProfessorDisciplinaFindFirstArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProfessorDisciplina that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaFindFirstOrThrowArgs} args - Arguments to find a ProfessorDisciplina
     * @example
     * // Get one ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProfessorDisciplinaFindFirstOrThrowArgs>(args?: SelectSubset<T, ProfessorDisciplinaFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProfessorDisciplinas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProfessorDisciplinas
     * const professorDisciplinas = await prisma.professorDisciplina.findMany()
     * 
     * // Get first 10 ProfessorDisciplinas
     * const professorDisciplinas = await prisma.professorDisciplina.findMany({ take: 10 })
     * 
     * // Only select the `professorId`
     * const professorDisciplinaWithProfessorIdOnly = await prisma.professorDisciplina.findMany({ select: { professorId: true } })
     * 
     */
    findMany<T extends ProfessorDisciplinaFindManyArgs>(args?: SelectSubset<T, ProfessorDisciplinaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProfessorDisciplina.
     * @param {ProfessorDisciplinaCreateArgs} args - Arguments to create a ProfessorDisciplina.
     * @example
     * // Create one ProfessorDisciplina
     * const ProfessorDisciplina = await prisma.professorDisciplina.create({
     *   data: {
     *     // ... data to create a ProfessorDisciplina
     *   }
     * })
     * 
     */
    create<T extends ProfessorDisciplinaCreateArgs>(args: SelectSubset<T, ProfessorDisciplinaCreateArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProfessorDisciplinas.
     * @param {ProfessorDisciplinaCreateManyArgs} args - Arguments to create many ProfessorDisciplinas.
     * @example
     * // Create many ProfessorDisciplinas
     * const professorDisciplina = await prisma.professorDisciplina.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProfessorDisciplinaCreateManyArgs>(args?: SelectSubset<T, ProfessorDisciplinaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProfessorDisciplinas and returns the data saved in the database.
     * @param {ProfessorDisciplinaCreateManyAndReturnArgs} args - Arguments to create many ProfessorDisciplinas.
     * @example
     * // Create many ProfessorDisciplinas
     * const professorDisciplina = await prisma.professorDisciplina.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProfessorDisciplinas and only return the `professorId`
     * const professorDisciplinaWithProfessorIdOnly = await prisma.professorDisciplina.createManyAndReturn({
     *   select: { professorId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProfessorDisciplinaCreateManyAndReturnArgs>(args?: SelectSubset<T, ProfessorDisciplinaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProfessorDisciplina.
     * @param {ProfessorDisciplinaDeleteArgs} args - Arguments to delete one ProfessorDisciplina.
     * @example
     * // Delete one ProfessorDisciplina
     * const ProfessorDisciplina = await prisma.professorDisciplina.delete({
     *   where: {
     *     // ... filter to delete one ProfessorDisciplina
     *   }
     * })
     * 
     */
    delete<T extends ProfessorDisciplinaDeleteArgs>(args: SelectSubset<T, ProfessorDisciplinaDeleteArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProfessorDisciplina.
     * @param {ProfessorDisciplinaUpdateArgs} args - Arguments to update one ProfessorDisciplina.
     * @example
     * // Update one ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProfessorDisciplinaUpdateArgs>(args: SelectSubset<T, ProfessorDisciplinaUpdateArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProfessorDisciplinas.
     * @param {ProfessorDisciplinaDeleteManyArgs} args - Arguments to filter ProfessorDisciplinas to delete.
     * @example
     * // Delete a few ProfessorDisciplinas
     * const { count } = await prisma.professorDisciplina.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProfessorDisciplinaDeleteManyArgs>(args?: SelectSubset<T, ProfessorDisciplinaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProfessorDisciplinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProfessorDisciplinas
     * const professorDisciplina = await prisma.professorDisciplina.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProfessorDisciplinaUpdateManyArgs>(args: SelectSubset<T, ProfessorDisciplinaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProfessorDisciplinas and returns the data updated in the database.
     * @param {ProfessorDisciplinaUpdateManyAndReturnArgs} args - Arguments to update many ProfessorDisciplinas.
     * @example
     * // Update many ProfessorDisciplinas
     * const professorDisciplina = await prisma.professorDisciplina.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProfessorDisciplinas and only return the `professorId`
     * const professorDisciplinaWithProfessorIdOnly = await prisma.professorDisciplina.updateManyAndReturn({
     *   select: { professorId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProfessorDisciplinaUpdateManyAndReturnArgs>(args: SelectSubset<T, ProfessorDisciplinaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProfessorDisciplina.
     * @param {ProfessorDisciplinaUpsertArgs} args - Arguments to update or create a ProfessorDisciplina.
     * @example
     * // Update or create a ProfessorDisciplina
     * const professorDisciplina = await prisma.professorDisciplina.upsert({
     *   create: {
     *     // ... data to create a ProfessorDisciplina
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProfessorDisciplina we want to update
     *   }
     * })
     */
    upsert<T extends ProfessorDisciplinaUpsertArgs>(args: SelectSubset<T, ProfessorDisciplinaUpsertArgs<ExtArgs>>): Prisma__ProfessorDisciplinaClient<$Result.GetResult<Prisma.$ProfessorDisciplinaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProfessorDisciplinas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaCountArgs} args - Arguments to filter ProfessorDisciplinas to count.
     * @example
     * // Count the number of ProfessorDisciplinas
     * const count = await prisma.professorDisciplina.count({
     *   where: {
     *     // ... the filter for the ProfessorDisciplinas we want to count
     *   }
     * })
    **/
    count<T extends ProfessorDisciplinaCountArgs>(
      args?: Subset<T, ProfessorDisciplinaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProfessorDisciplinaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProfessorDisciplina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProfessorDisciplinaAggregateArgs>(args: Subset<T, ProfessorDisciplinaAggregateArgs>): Prisma.PrismaPromise<GetProfessorDisciplinaAggregateType<T>>

    /**
     * Group by ProfessorDisciplina.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfessorDisciplinaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProfessorDisciplinaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProfessorDisciplinaGroupByArgs['orderBy'] }
        : { orderBy?: ProfessorDisciplinaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProfessorDisciplinaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfessorDisciplinaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProfessorDisciplina model
   */
  readonly fields: ProfessorDisciplinaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProfessorDisciplina.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProfessorDisciplinaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    disciplina<T extends DisciplinaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DisciplinaDefaultArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    turma<T extends TurmaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmaDefaultArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProfessorDisciplina model
   */
  interface ProfessorDisciplinaFieldRefs {
    readonly professorId: FieldRef<"ProfessorDisciplina", 'Int'>
    readonly disciplinaId: FieldRef<"ProfessorDisciplina", 'Int'>
    readonly turmaId: FieldRef<"ProfessorDisciplina", 'Int'>
    readonly anoLetivo: FieldRef<"ProfessorDisciplina", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ProfessorDisciplina findUnique
   */
  export type ProfessorDisciplinaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which ProfessorDisciplina to fetch.
     */
    where: ProfessorDisciplinaWhereUniqueInput
  }

  /**
   * ProfessorDisciplina findUniqueOrThrow
   */
  export type ProfessorDisciplinaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which ProfessorDisciplina to fetch.
     */
    where: ProfessorDisciplinaWhereUniqueInput
  }

  /**
   * ProfessorDisciplina findFirst
   */
  export type ProfessorDisciplinaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which ProfessorDisciplina to fetch.
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProfessorDisciplinas to fetch.
     */
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProfessorDisciplinas.
     */
    cursor?: ProfessorDisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProfessorDisciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProfessorDisciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProfessorDisciplinas.
     */
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * ProfessorDisciplina findFirstOrThrow
   */
  export type ProfessorDisciplinaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which ProfessorDisciplina to fetch.
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProfessorDisciplinas to fetch.
     */
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProfessorDisciplinas.
     */
    cursor?: ProfessorDisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProfessorDisciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProfessorDisciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProfessorDisciplinas.
     */
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * ProfessorDisciplina findMany
   */
  export type ProfessorDisciplinaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter, which ProfessorDisciplinas to fetch.
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProfessorDisciplinas to fetch.
     */
    orderBy?: ProfessorDisciplinaOrderByWithRelationInput | ProfessorDisciplinaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProfessorDisciplinas.
     */
    cursor?: ProfessorDisciplinaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProfessorDisciplinas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProfessorDisciplinas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProfessorDisciplinas.
     */
    distinct?: ProfessorDisciplinaScalarFieldEnum | ProfessorDisciplinaScalarFieldEnum[]
  }

  /**
   * ProfessorDisciplina create
   */
  export type ProfessorDisciplinaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * The data needed to create a ProfessorDisciplina.
     */
    data: XOR<ProfessorDisciplinaCreateInput, ProfessorDisciplinaUncheckedCreateInput>
  }

  /**
   * ProfessorDisciplina createMany
   */
  export type ProfessorDisciplinaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProfessorDisciplinas.
     */
    data: ProfessorDisciplinaCreateManyInput | ProfessorDisciplinaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProfessorDisciplina createManyAndReturn
   */
  export type ProfessorDisciplinaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * The data used to create many ProfessorDisciplinas.
     */
    data: ProfessorDisciplinaCreateManyInput | ProfessorDisciplinaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProfessorDisciplina update
   */
  export type ProfessorDisciplinaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * The data needed to update a ProfessorDisciplina.
     */
    data: XOR<ProfessorDisciplinaUpdateInput, ProfessorDisciplinaUncheckedUpdateInput>
    /**
     * Choose, which ProfessorDisciplina to update.
     */
    where: ProfessorDisciplinaWhereUniqueInput
  }

  /**
   * ProfessorDisciplina updateMany
   */
  export type ProfessorDisciplinaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProfessorDisciplinas.
     */
    data: XOR<ProfessorDisciplinaUpdateManyMutationInput, ProfessorDisciplinaUncheckedUpdateManyInput>
    /**
     * Filter which ProfessorDisciplinas to update
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * Limit how many ProfessorDisciplinas to update.
     */
    limit?: number
  }

  /**
   * ProfessorDisciplina updateManyAndReturn
   */
  export type ProfessorDisciplinaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * The data used to update ProfessorDisciplinas.
     */
    data: XOR<ProfessorDisciplinaUpdateManyMutationInput, ProfessorDisciplinaUncheckedUpdateManyInput>
    /**
     * Filter which ProfessorDisciplinas to update
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * Limit how many ProfessorDisciplinas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProfessorDisciplina upsert
   */
  export type ProfessorDisciplinaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * The filter to search for the ProfessorDisciplina to update in case it exists.
     */
    where: ProfessorDisciplinaWhereUniqueInput
    /**
     * In case the ProfessorDisciplina found by the `where` argument doesn't exist, create a new ProfessorDisciplina with this data.
     */
    create: XOR<ProfessorDisciplinaCreateInput, ProfessorDisciplinaUncheckedCreateInput>
    /**
     * In case the ProfessorDisciplina was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProfessorDisciplinaUpdateInput, ProfessorDisciplinaUncheckedUpdateInput>
  }

  /**
   * ProfessorDisciplina delete
   */
  export type ProfessorDisciplinaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
    /**
     * Filter which ProfessorDisciplina to delete.
     */
    where: ProfessorDisciplinaWhereUniqueInput
  }

  /**
   * ProfessorDisciplina deleteMany
   */
  export type ProfessorDisciplinaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProfessorDisciplinas to delete
     */
    where?: ProfessorDisciplinaWhereInput
    /**
     * Limit how many ProfessorDisciplinas to delete.
     */
    limit?: number
  }

  /**
   * ProfessorDisciplina without action
   */
  export type ProfessorDisciplinaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProfessorDisciplina
     */
    select?: ProfessorDisciplinaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProfessorDisciplina
     */
    omit?: ProfessorDisciplinaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfessorDisciplinaInclude<ExtArgs> | null
  }


  /**
   * Model Planejamento
   */

  export type AggregatePlanejamento = {
    _count: PlanejamentoCountAggregateOutputType | null
    _avg: PlanejamentoAvgAggregateOutputType | null
    _sum: PlanejamentoSumAggregateOutputType | null
    _min: PlanejamentoMinAggregateOutputType | null
    _max: PlanejamentoMaxAggregateOutputType | null
  }

  export type PlanejamentoAvgAggregateOutputType = {
    id: number | null
    disciplinaId: number | null
    turmaId: number | null
    professorId: number | null
    bimestre: number | null
    anoLetivo: number | null
  }

  export type PlanejamentoSumAggregateOutputType = {
    id: number | null
    disciplinaId: number | null
    turmaId: number | null
    professorId: number | null
    bimestre: number | null
    anoLetivo: number | null
  }

  export type PlanejamentoMinAggregateOutputType = {
    id: number | null
    disciplinaId: number | null
    turmaId: number | null
    professorId: number | null
    bimestre: number | null
    anoLetivo: number | null
    objetivos: string | null
    metodologia: string | null
    avaliacao: string | null
    observacao: string | null
    status: $Enums.StatusPlanejamento | null
    dataCriacao: Date | null
    dataPublicacao: Date | null
    ultimaAtualizacao: Date | null
  }

  export type PlanejamentoMaxAggregateOutputType = {
    id: number | null
    disciplinaId: number | null
    turmaId: number | null
    professorId: number | null
    bimestre: number | null
    anoLetivo: number | null
    objetivos: string | null
    metodologia: string | null
    avaliacao: string | null
    observacao: string | null
    status: $Enums.StatusPlanejamento | null
    dataCriacao: Date | null
    dataPublicacao: Date | null
    ultimaAtualizacao: Date | null
  }

  export type PlanejamentoCountAggregateOutputType = {
    id: number
    disciplinaId: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: number
    conteudos: number
    metodologia: number
    recursos: number
    avaliacao: number
    cronograma: number
    observacao: number
    status: number
    dataCriacao: number
    dataPublicacao: number
    ultimaAtualizacao: number
    _all: number
  }


  export type PlanejamentoAvgAggregateInputType = {
    id?: true
    disciplinaId?: true
    turmaId?: true
    professorId?: true
    bimestre?: true
    anoLetivo?: true
  }

  export type PlanejamentoSumAggregateInputType = {
    id?: true
    disciplinaId?: true
    turmaId?: true
    professorId?: true
    bimestre?: true
    anoLetivo?: true
  }

  export type PlanejamentoMinAggregateInputType = {
    id?: true
    disciplinaId?: true
    turmaId?: true
    professorId?: true
    bimestre?: true
    anoLetivo?: true
    objetivos?: true
    metodologia?: true
    avaliacao?: true
    observacao?: true
    status?: true
    dataCriacao?: true
    dataPublicacao?: true
    ultimaAtualizacao?: true
  }

  export type PlanejamentoMaxAggregateInputType = {
    id?: true
    disciplinaId?: true
    turmaId?: true
    professorId?: true
    bimestre?: true
    anoLetivo?: true
    objetivos?: true
    metodologia?: true
    avaliacao?: true
    observacao?: true
    status?: true
    dataCriacao?: true
    dataPublicacao?: true
    ultimaAtualizacao?: true
  }

  export type PlanejamentoCountAggregateInputType = {
    id?: true
    disciplinaId?: true
    turmaId?: true
    professorId?: true
    bimestre?: true
    anoLetivo?: true
    objetivos?: true
    conteudos?: true
    metodologia?: true
    recursos?: true
    avaliacao?: true
    cronograma?: true
    observacao?: true
    status?: true
    dataCriacao?: true
    dataPublicacao?: true
    ultimaAtualizacao?: true
    _all?: true
  }

  export type PlanejamentoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Planejamento to aggregate.
     */
    where?: PlanejamentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Planejamentos to fetch.
     */
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlanejamentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Planejamentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Planejamentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Planejamentos
    **/
    _count?: true | PlanejamentoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlanejamentoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlanejamentoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlanejamentoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlanejamentoMaxAggregateInputType
  }

  export type GetPlanejamentoAggregateType<T extends PlanejamentoAggregateArgs> = {
        [P in keyof T & keyof AggregatePlanejamento]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlanejamento[P]>
      : GetScalarType<T[P], AggregatePlanejamento[P]>
  }




  export type PlanejamentoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanejamentoWhereInput
    orderBy?: PlanejamentoOrderByWithAggregationInput | PlanejamentoOrderByWithAggregationInput[]
    by: PlanejamentoScalarFieldEnum[] | PlanejamentoScalarFieldEnum
    having?: PlanejamentoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlanejamentoCountAggregateInputType | true
    _avg?: PlanejamentoAvgAggregateInputType
    _sum?: PlanejamentoSumAggregateInputType
    _min?: PlanejamentoMinAggregateInputType
    _max?: PlanejamentoMaxAggregateInputType
  }

  export type PlanejamentoGroupByOutputType = {
    id: number
    disciplinaId: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos: string[]
    metodologia: string
    recursos: string[]
    avaliacao: string
    cronograma: JsonValue
    observacao: string | null
    status: $Enums.StatusPlanejamento
    dataCriacao: Date
    dataPublicacao: Date | null
    ultimaAtualizacao: Date
    _count: PlanejamentoCountAggregateOutputType | null
    _avg: PlanejamentoAvgAggregateOutputType | null
    _sum: PlanejamentoSumAggregateOutputType | null
    _min: PlanejamentoMinAggregateOutputType | null
    _max: PlanejamentoMaxAggregateOutputType | null
  }

  type GetPlanejamentoGroupByPayload<T extends PlanejamentoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlanejamentoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlanejamentoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlanejamentoGroupByOutputType[P]>
            : GetScalarType<T[P], PlanejamentoGroupByOutputType[P]>
        }
      >
    >


  export type PlanejamentoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    professorId?: boolean
    bimestre?: boolean
    anoLetivo?: boolean
    objetivos?: boolean
    conteudos?: boolean
    metodologia?: boolean
    recursos?: boolean
    avaliacao?: boolean
    cronograma?: boolean
    observacao?: boolean
    status?: boolean
    dataCriacao?: boolean
    dataPublicacao?: boolean
    ultimaAtualizacao?: boolean
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    planosAula?: boolean | Planejamento$planosAulaArgs<ExtArgs>
    _count?: boolean | PlanejamentoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planejamento"]>

  export type PlanejamentoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    professorId?: boolean
    bimestre?: boolean
    anoLetivo?: boolean
    objetivos?: boolean
    conteudos?: boolean
    metodologia?: boolean
    recursos?: boolean
    avaliacao?: boolean
    cronograma?: boolean
    observacao?: boolean
    status?: boolean
    dataCriacao?: boolean
    dataPublicacao?: boolean
    ultimaAtualizacao?: boolean
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planejamento"]>

  export type PlanejamentoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    professorId?: boolean
    bimestre?: boolean
    anoLetivo?: boolean
    objetivos?: boolean
    conteudos?: boolean
    metodologia?: boolean
    recursos?: boolean
    avaliacao?: boolean
    cronograma?: boolean
    observacao?: boolean
    status?: boolean
    dataCriacao?: boolean
    dataPublicacao?: boolean
    ultimaAtualizacao?: boolean
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planejamento"]>

  export type PlanejamentoSelectScalar = {
    id?: boolean
    disciplinaId?: boolean
    turmaId?: boolean
    professorId?: boolean
    bimestre?: boolean
    anoLetivo?: boolean
    objetivos?: boolean
    conteudos?: boolean
    metodologia?: boolean
    recursos?: boolean
    avaliacao?: boolean
    cronograma?: boolean
    observacao?: boolean
    status?: boolean
    dataCriacao?: boolean
    dataPublicacao?: boolean
    ultimaAtualizacao?: boolean
  }

  export type PlanejamentoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "disciplinaId" | "turmaId" | "professorId" | "bimestre" | "anoLetivo" | "objetivos" | "conteudos" | "metodologia" | "recursos" | "avaliacao" | "cronograma" | "observacao" | "status" | "dataCriacao" | "dataPublicacao" | "ultimaAtualizacao", ExtArgs["result"]["planejamento"]>
  export type PlanejamentoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    planosAula?: boolean | Planejamento$planosAulaArgs<ExtArgs>
    _count?: boolean | PlanejamentoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PlanejamentoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type PlanejamentoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $PlanejamentoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Planejamento"
    objects: {
      disciplina: Prisma.$DisciplinaPayload<ExtArgs>
      turma: Prisma.$TurmaPayload<ExtArgs>
      professor: Prisma.$UsuarioPayload<ExtArgs>
      planosAula: Prisma.$PlanoAulaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      disciplinaId: number
      turmaId: number
      professorId: number
      bimestre: number
      anoLetivo: number
      objetivos: string
      conteudos: string[]
      metodologia: string
      recursos: string[]
      avaliacao: string
      cronograma: Prisma.JsonValue
      observacao: string | null
      status: $Enums.StatusPlanejamento
      dataCriacao: Date
      dataPublicacao: Date | null
      ultimaAtualizacao: Date
    }, ExtArgs["result"]["planejamento"]>
    composites: {}
  }

  type PlanejamentoGetPayload<S extends boolean | null | undefined | PlanejamentoDefaultArgs> = $Result.GetResult<Prisma.$PlanejamentoPayload, S>

  type PlanejamentoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlanejamentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlanejamentoCountAggregateInputType | true
    }

  export interface PlanejamentoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Planejamento'], meta: { name: 'Planejamento' } }
    /**
     * Find zero or one Planejamento that matches the filter.
     * @param {PlanejamentoFindUniqueArgs} args - Arguments to find a Planejamento
     * @example
     * // Get one Planejamento
     * const planejamento = await prisma.planejamento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanejamentoFindUniqueArgs>(args: SelectSubset<T, PlanejamentoFindUniqueArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Planejamento that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanejamentoFindUniqueOrThrowArgs} args - Arguments to find a Planejamento
     * @example
     * // Get one Planejamento
     * const planejamento = await prisma.planejamento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanejamentoFindUniqueOrThrowArgs>(args: SelectSubset<T, PlanejamentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Planejamento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoFindFirstArgs} args - Arguments to find a Planejamento
     * @example
     * // Get one Planejamento
     * const planejamento = await prisma.planejamento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanejamentoFindFirstArgs>(args?: SelectSubset<T, PlanejamentoFindFirstArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Planejamento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoFindFirstOrThrowArgs} args - Arguments to find a Planejamento
     * @example
     * // Get one Planejamento
     * const planejamento = await prisma.planejamento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanejamentoFindFirstOrThrowArgs>(args?: SelectSubset<T, PlanejamentoFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Planejamentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Planejamentos
     * const planejamentos = await prisma.planejamento.findMany()
     * 
     * // Get first 10 Planejamentos
     * const planejamentos = await prisma.planejamento.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const planejamentoWithIdOnly = await prisma.planejamento.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlanejamentoFindManyArgs>(args?: SelectSubset<T, PlanejamentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Planejamento.
     * @param {PlanejamentoCreateArgs} args - Arguments to create a Planejamento.
     * @example
     * // Create one Planejamento
     * const Planejamento = await prisma.planejamento.create({
     *   data: {
     *     // ... data to create a Planejamento
     *   }
     * })
     * 
     */
    create<T extends PlanejamentoCreateArgs>(args: SelectSubset<T, PlanejamentoCreateArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Planejamentos.
     * @param {PlanejamentoCreateManyArgs} args - Arguments to create many Planejamentos.
     * @example
     * // Create many Planejamentos
     * const planejamento = await prisma.planejamento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlanejamentoCreateManyArgs>(args?: SelectSubset<T, PlanejamentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Planejamentos and returns the data saved in the database.
     * @param {PlanejamentoCreateManyAndReturnArgs} args - Arguments to create many Planejamentos.
     * @example
     * // Create many Planejamentos
     * const planejamento = await prisma.planejamento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Planejamentos and only return the `id`
     * const planejamentoWithIdOnly = await prisma.planejamento.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlanejamentoCreateManyAndReturnArgs>(args?: SelectSubset<T, PlanejamentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Planejamento.
     * @param {PlanejamentoDeleteArgs} args - Arguments to delete one Planejamento.
     * @example
     * // Delete one Planejamento
     * const Planejamento = await prisma.planejamento.delete({
     *   where: {
     *     // ... filter to delete one Planejamento
     *   }
     * })
     * 
     */
    delete<T extends PlanejamentoDeleteArgs>(args: SelectSubset<T, PlanejamentoDeleteArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Planejamento.
     * @param {PlanejamentoUpdateArgs} args - Arguments to update one Planejamento.
     * @example
     * // Update one Planejamento
     * const planejamento = await prisma.planejamento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlanejamentoUpdateArgs>(args: SelectSubset<T, PlanejamentoUpdateArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Planejamentos.
     * @param {PlanejamentoDeleteManyArgs} args - Arguments to filter Planejamentos to delete.
     * @example
     * // Delete a few Planejamentos
     * const { count } = await prisma.planejamento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlanejamentoDeleteManyArgs>(args?: SelectSubset<T, PlanejamentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Planejamentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Planejamentos
     * const planejamento = await prisma.planejamento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlanejamentoUpdateManyArgs>(args: SelectSubset<T, PlanejamentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Planejamentos and returns the data updated in the database.
     * @param {PlanejamentoUpdateManyAndReturnArgs} args - Arguments to update many Planejamentos.
     * @example
     * // Update many Planejamentos
     * const planejamento = await prisma.planejamento.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Planejamentos and only return the `id`
     * const planejamentoWithIdOnly = await prisma.planejamento.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlanejamentoUpdateManyAndReturnArgs>(args: SelectSubset<T, PlanejamentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Planejamento.
     * @param {PlanejamentoUpsertArgs} args - Arguments to update or create a Planejamento.
     * @example
     * // Update or create a Planejamento
     * const planejamento = await prisma.planejamento.upsert({
     *   create: {
     *     // ... data to create a Planejamento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Planejamento we want to update
     *   }
     * })
     */
    upsert<T extends PlanejamentoUpsertArgs>(args: SelectSubset<T, PlanejamentoUpsertArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Planejamentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoCountArgs} args - Arguments to filter Planejamentos to count.
     * @example
     * // Count the number of Planejamentos
     * const count = await prisma.planejamento.count({
     *   where: {
     *     // ... the filter for the Planejamentos we want to count
     *   }
     * })
    **/
    count<T extends PlanejamentoCountArgs>(
      args?: Subset<T, PlanejamentoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlanejamentoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Planejamento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlanejamentoAggregateArgs>(args: Subset<T, PlanejamentoAggregateArgs>): Prisma.PrismaPromise<GetPlanejamentoAggregateType<T>>

    /**
     * Group by Planejamento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanejamentoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlanejamentoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlanejamentoGroupByArgs['orderBy'] }
        : { orderBy?: PlanejamentoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlanejamentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanejamentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Planejamento model
   */
  readonly fields: PlanejamentoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Planejamento.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlanejamentoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    disciplina<T extends DisciplinaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DisciplinaDefaultArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    turma<T extends TurmaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmaDefaultArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    planosAula<T extends Planejamento$planosAulaArgs<ExtArgs> = {}>(args?: Subset<T, Planejamento$planosAulaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Planejamento model
   */
  interface PlanejamentoFieldRefs {
    readonly id: FieldRef<"Planejamento", 'Int'>
    readonly disciplinaId: FieldRef<"Planejamento", 'Int'>
    readonly turmaId: FieldRef<"Planejamento", 'Int'>
    readonly professorId: FieldRef<"Planejamento", 'Int'>
    readonly bimestre: FieldRef<"Planejamento", 'Int'>
    readonly anoLetivo: FieldRef<"Planejamento", 'Int'>
    readonly objetivos: FieldRef<"Planejamento", 'String'>
    readonly conteudos: FieldRef<"Planejamento", 'String[]'>
    readonly metodologia: FieldRef<"Planejamento", 'String'>
    readonly recursos: FieldRef<"Planejamento", 'String[]'>
    readonly avaliacao: FieldRef<"Planejamento", 'String'>
    readonly cronograma: FieldRef<"Planejamento", 'Json'>
    readonly observacao: FieldRef<"Planejamento", 'String'>
    readonly status: FieldRef<"Planejamento", 'StatusPlanejamento'>
    readonly dataCriacao: FieldRef<"Planejamento", 'DateTime'>
    readonly dataPublicacao: FieldRef<"Planejamento", 'DateTime'>
    readonly ultimaAtualizacao: FieldRef<"Planejamento", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Planejamento findUnique
   */
  export type PlanejamentoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter, which Planejamento to fetch.
     */
    where: PlanejamentoWhereUniqueInput
  }

  /**
   * Planejamento findUniqueOrThrow
   */
  export type PlanejamentoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter, which Planejamento to fetch.
     */
    where: PlanejamentoWhereUniqueInput
  }

  /**
   * Planejamento findFirst
   */
  export type PlanejamentoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter, which Planejamento to fetch.
     */
    where?: PlanejamentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Planejamentos to fetch.
     */
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Planejamentos.
     */
    cursor?: PlanejamentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Planejamentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Planejamentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Planejamentos.
     */
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Planejamento findFirstOrThrow
   */
  export type PlanejamentoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter, which Planejamento to fetch.
     */
    where?: PlanejamentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Planejamentos to fetch.
     */
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Planejamentos.
     */
    cursor?: PlanejamentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Planejamentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Planejamentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Planejamentos.
     */
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Planejamento findMany
   */
  export type PlanejamentoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter, which Planejamentos to fetch.
     */
    where?: PlanejamentoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Planejamentos to fetch.
     */
    orderBy?: PlanejamentoOrderByWithRelationInput | PlanejamentoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Planejamentos.
     */
    cursor?: PlanejamentoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Planejamentos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Planejamentos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Planejamentos.
     */
    distinct?: PlanejamentoScalarFieldEnum | PlanejamentoScalarFieldEnum[]
  }

  /**
   * Planejamento create
   */
  export type PlanejamentoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * The data needed to create a Planejamento.
     */
    data: XOR<PlanejamentoCreateInput, PlanejamentoUncheckedCreateInput>
  }

  /**
   * Planejamento createMany
   */
  export type PlanejamentoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Planejamentos.
     */
    data: PlanejamentoCreateManyInput | PlanejamentoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Planejamento createManyAndReturn
   */
  export type PlanejamentoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * The data used to create many Planejamentos.
     */
    data: PlanejamentoCreateManyInput | PlanejamentoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Planejamento update
   */
  export type PlanejamentoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * The data needed to update a Planejamento.
     */
    data: XOR<PlanejamentoUpdateInput, PlanejamentoUncheckedUpdateInput>
    /**
     * Choose, which Planejamento to update.
     */
    where: PlanejamentoWhereUniqueInput
  }

  /**
   * Planejamento updateMany
   */
  export type PlanejamentoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Planejamentos.
     */
    data: XOR<PlanejamentoUpdateManyMutationInput, PlanejamentoUncheckedUpdateManyInput>
    /**
     * Filter which Planejamentos to update
     */
    where?: PlanejamentoWhereInput
    /**
     * Limit how many Planejamentos to update.
     */
    limit?: number
  }

  /**
   * Planejamento updateManyAndReturn
   */
  export type PlanejamentoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * The data used to update Planejamentos.
     */
    data: XOR<PlanejamentoUpdateManyMutationInput, PlanejamentoUncheckedUpdateManyInput>
    /**
     * Filter which Planejamentos to update
     */
    where?: PlanejamentoWhereInput
    /**
     * Limit how many Planejamentos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Planejamento upsert
   */
  export type PlanejamentoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * The filter to search for the Planejamento to update in case it exists.
     */
    where: PlanejamentoWhereUniqueInput
    /**
     * In case the Planejamento found by the `where` argument doesn't exist, create a new Planejamento with this data.
     */
    create: XOR<PlanejamentoCreateInput, PlanejamentoUncheckedCreateInput>
    /**
     * In case the Planejamento was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlanejamentoUpdateInput, PlanejamentoUncheckedUpdateInput>
  }

  /**
   * Planejamento delete
   */
  export type PlanejamentoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
    /**
     * Filter which Planejamento to delete.
     */
    where: PlanejamentoWhereUniqueInput
  }

  /**
   * Planejamento deleteMany
   */
  export type PlanejamentoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Planejamentos to delete
     */
    where?: PlanejamentoWhereInput
    /**
     * Limit how many Planejamentos to delete.
     */
    limit?: number
  }

  /**
   * Planejamento.planosAula
   */
  export type Planejamento$planosAulaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    where?: PlanoAulaWhereInput
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    cursor?: PlanoAulaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlanoAulaScalarFieldEnum | PlanoAulaScalarFieldEnum[]
  }

  /**
   * Planejamento without action
   */
  export type PlanejamentoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Planejamento
     */
    select?: PlanejamentoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Planejamento
     */
    omit?: PlanejamentoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanejamentoInclude<ExtArgs> | null
  }


  /**
   * Model PlanoAula
   */

  export type AggregatePlanoAula = {
    _count: PlanoAulaCountAggregateOutputType | null
    _avg: PlanoAulaAvgAggregateOutputType | null
    _sum: PlanoAulaSumAggregateOutputType | null
    _min: PlanoAulaMinAggregateOutputType | null
    _max: PlanoAulaMaxAggregateOutputType | null
  }

  export type PlanoAulaAvgAggregateOutputType = {
    id: number | null
    planejamentoId: number | null
    duracao: number | null
    professorId: number | null
  }

  export type PlanoAulaSumAggregateOutputType = {
    id: number | null
    planejamentoId: number | null
    duracao: number | null
    professorId: number | null
  }

  export type PlanoAulaMinAggregateOutputType = {
    id: number | null
    planejamentoId: number | null
    titulo: string | null
    objetivo: string | null
    duracao: number | null
    desenvolvimento: string | null
    avaliacao: string | null
    data: Date | null
    observacao: string | null
    professorId: number | null
  }

  export type PlanoAulaMaxAggregateOutputType = {
    id: number | null
    planejamentoId: number | null
    titulo: string | null
    objetivo: string | null
    duracao: number | null
    desenvolvimento: string | null
    avaliacao: string | null
    data: Date | null
    observacao: string | null
    professorId: number | null
  }

  export type PlanoAulaCountAggregateOutputType = {
    id: number
    planejamentoId: number
    titulo: number
    objetivo: number
    duracao: number
    materiais: number
    desenvolvimento: number
    avaliacao: number
    data: number
    observacao: number
    professorId: number
    _all: number
  }


  export type PlanoAulaAvgAggregateInputType = {
    id?: true
    planejamentoId?: true
    duracao?: true
    professorId?: true
  }

  export type PlanoAulaSumAggregateInputType = {
    id?: true
    planejamentoId?: true
    duracao?: true
    professorId?: true
  }

  export type PlanoAulaMinAggregateInputType = {
    id?: true
    planejamentoId?: true
    titulo?: true
    objetivo?: true
    duracao?: true
    desenvolvimento?: true
    avaliacao?: true
    data?: true
    observacao?: true
    professorId?: true
  }

  export type PlanoAulaMaxAggregateInputType = {
    id?: true
    planejamentoId?: true
    titulo?: true
    objetivo?: true
    duracao?: true
    desenvolvimento?: true
    avaliacao?: true
    data?: true
    observacao?: true
    professorId?: true
  }

  export type PlanoAulaCountAggregateInputType = {
    id?: true
    planejamentoId?: true
    titulo?: true
    objetivo?: true
    duracao?: true
    materiais?: true
    desenvolvimento?: true
    avaliacao?: true
    data?: true
    observacao?: true
    professorId?: true
    _all?: true
  }

  export type PlanoAulaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlanoAula to aggregate.
     */
    where?: PlanoAulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlanoAulas to fetch.
     */
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlanoAulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlanoAulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlanoAulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PlanoAulas
    **/
    _count?: true | PlanoAulaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlanoAulaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlanoAulaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlanoAulaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlanoAulaMaxAggregateInputType
  }

  export type GetPlanoAulaAggregateType<T extends PlanoAulaAggregateArgs> = {
        [P in keyof T & keyof AggregatePlanoAula]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlanoAula[P]>
      : GetScalarType<T[P], AggregatePlanoAula[P]>
  }




  export type PlanoAulaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanoAulaWhereInput
    orderBy?: PlanoAulaOrderByWithAggregationInput | PlanoAulaOrderByWithAggregationInput[]
    by: PlanoAulaScalarFieldEnum[] | PlanoAulaScalarFieldEnum
    having?: PlanoAulaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlanoAulaCountAggregateInputType | true
    _avg?: PlanoAulaAvgAggregateInputType
    _sum?: PlanoAulaSumAggregateInputType
    _min?: PlanoAulaMinAggregateInputType
    _max?: PlanoAulaMaxAggregateInputType
  }

  export type PlanoAulaGroupByOutputType = {
    id: number
    planejamentoId: number
    titulo: string
    objetivo: string
    duracao: number
    materiais: string[]
    desenvolvimento: string
    avaliacao: string
    data: Date
    observacao: string | null
    professorId: number
    _count: PlanoAulaCountAggregateOutputType | null
    _avg: PlanoAulaAvgAggregateOutputType | null
    _sum: PlanoAulaSumAggregateOutputType | null
    _min: PlanoAulaMinAggregateOutputType | null
    _max: PlanoAulaMaxAggregateOutputType | null
  }

  type GetPlanoAulaGroupByPayload<T extends PlanoAulaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlanoAulaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlanoAulaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlanoAulaGroupByOutputType[P]>
            : GetScalarType<T[P], PlanoAulaGroupByOutputType[P]>
        }
      >
    >


  export type PlanoAulaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planejamentoId?: boolean
    titulo?: boolean
    objetivo?: boolean
    duracao?: boolean
    materiais?: boolean
    desenvolvimento?: boolean
    avaliacao?: boolean
    data?: boolean
    observacao?: boolean
    professorId?: boolean
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planoAula"]>

  export type PlanoAulaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planejamentoId?: boolean
    titulo?: boolean
    objetivo?: boolean
    duracao?: boolean
    materiais?: boolean
    desenvolvimento?: boolean
    avaliacao?: boolean
    data?: boolean
    observacao?: boolean
    professorId?: boolean
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planoAula"]>

  export type PlanoAulaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    planejamentoId?: boolean
    titulo?: boolean
    objetivo?: boolean
    duracao?: boolean
    materiais?: boolean
    desenvolvimento?: boolean
    avaliacao?: boolean
    data?: boolean
    observacao?: boolean
    professorId?: boolean
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["planoAula"]>

  export type PlanoAulaSelectScalar = {
    id?: boolean
    planejamentoId?: boolean
    titulo?: boolean
    objetivo?: boolean
    duracao?: boolean
    materiais?: boolean
    desenvolvimento?: boolean
    avaliacao?: boolean
    data?: boolean
    observacao?: boolean
    professorId?: boolean
  }

  export type PlanoAulaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "planejamentoId" | "titulo" | "objetivo" | "duracao" | "materiais" | "desenvolvimento" | "avaliacao" | "data" | "observacao" | "professorId", ExtArgs["result"]["planoAula"]>
  export type PlanoAulaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type PlanoAulaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type PlanoAulaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    planejamento?: boolean | PlanejamentoDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $PlanoAulaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PlanoAula"
    objects: {
      planejamento: Prisma.$PlanejamentoPayload<ExtArgs>
      professor: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      planejamentoId: number
      titulo: string
      objetivo: string
      duracao: number
      materiais: string[]
      desenvolvimento: string
      avaliacao: string
      data: Date
      observacao: string | null
      professorId: number
    }, ExtArgs["result"]["planoAula"]>
    composites: {}
  }

  type PlanoAulaGetPayload<S extends boolean | null | undefined | PlanoAulaDefaultArgs> = $Result.GetResult<Prisma.$PlanoAulaPayload, S>

  type PlanoAulaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlanoAulaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlanoAulaCountAggregateInputType | true
    }

  export interface PlanoAulaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PlanoAula'], meta: { name: 'PlanoAula' } }
    /**
     * Find zero or one PlanoAula that matches the filter.
     * @param {PlanoAulaFindUniqueArgs} args - Arguments to find a PlanoAula
     * @example
     * // Get one PlanoAula
     * const planoAula = await prisma.planoAula.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanoAulaFindUniqueArgs>(args: SelectSubset<T, PlanoAulaFindUniqueArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PlanoAula that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanoAulaFindUniqueOrThrowArgs} args - Arguments to find a PlanoAula
     * @example
     * // Get one PlanoAula
     * const planoAula = await prisma.planoAula.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanoAulaFindUniqueOrThrowArgs>(args: SelectSubset<T, PlanoAulaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlanoAula that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaFindFirstArgs} args - Arguments to find a PlanoAula
     * @example
     * // Get one PlanoAula
     * const planoAula = await prisma.planoAula.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanoAulaFindFirstArgs>(args?: SelectSubset<T, PlanoAulaFindFirstArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlanoAula that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaFindFirstOrThrowArgs} args - Arguments to find a PlanoAula
     * @example
     * // Get one PlanoAula
     * const planoAula = await prisma.planoAula.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanoAulaFindFirstOrThrowArgs>(args?: SelectSubset<T, PlanoAulaFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PlanoAulas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlanoAulas
     * const planoAulas = await prisma.planoAula.findMany()
     * 
     * // Get first 10 PlanoAulas
     * const planoAulas = await prisma.planoAula.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const planoAulaWithIdOnly = await prisma.planoAula.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlanoAulaFindManyArgs>(args?: SelectSubset<T, PlanoAulaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PlanoAula.
     * @param {PlanoAulaCreateArgs} args - Arguments to create a PlanoAula.
     * @example
     * // Create one PlanoAula
     * const PlanoAula = await prisma.planoAula.create({
     *   data: {
     *     // ... data to create a PlanoAula
     *   }
     * })
     * 
     */
    create<T extends PlanoAulaCreateArgs>(args: SelectSubset<T, PlanoAulaCreateArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PlanoAulas.
     * @param {PlanoAulaCreateManyArgs} args - Arguments to create many PlanoAulas.
     * @example
     * // Create many PlanoAulas
     * const planoAula = await prisma.planoAula.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlanoAulaCreateManyArgs>(args?: SelectSubset<T, PlanoAulaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PlanoAulas and returns the data saved in the database.
     * @param {PlanoAulaCreateManyAndReturnArgs} args - Arguments to create many PlanoAulas.
     * @example
     * // Create many PlanoAulas
     * const planoAula = await prisma.planoAula.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PlanoAulas and only return the `id`
     * const planoAulaWithIdOnly = await prisma.planoAula.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlanoAulaCreateManyAndReturnArgs>(args?: SelectSubset<T, PlanoAulaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PlanoAula.
     * @param {PlanoAulaDeleteArgs} args - Arguments to delete one PlanoAula.
     * @example
     * // Delete one PlanoAula
     * const PlanoAula = await prisma.planoAula.delete({
     *   where: {
     *     // ... filter to delete one PlanoAula
     *   }
     * })
     * 
     */
    delete<T extends PlanoAulaDeleteArgs>(args: SelectSubset<T, PlanoAulaDeleteArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PlanoAula.
     * @param {PlanoAulaUpdateArgs} args - Arguments to update one PlanoAula.
     * @example
     * // Update one PlanoAula
     * const planoAula = await prisma.planoAula.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlanoAulaUpdateArgs>(args: SelectSubset<T, PlanoAulaUpdateArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PlanoAulas.
     * @param {PlanoAulaDeleteManyArgs} args - Arguments to filter PlanoAulas to delete.
     * @example
     * // Delete a few PlanoAulas
     * const { count } = await prisma.planoAula.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlanoAulaDeleteManyArgs>(args?: SelectSubset<T, PlanoAulaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlanoAulas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlanoAulas
     * const planoAula = await prisma.planoAula.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlanoAulaUpdateManyArgs>(args: SelectSubset<T, PlanoAulaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlanoAulas and returns the data updated in the database.
     * @param {PlanoAulaUpdateManyAndReturnArgs} args - Arguments to update many PlanoAulas.
     * @example
     * // Update many PlanoAulas
     * const planoAula = await prisma.planoAula.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PlanoAulas and only return the `id`
     * const planoAulaWithIdOnly = await prisma.planoAula.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlanoAulaUpdateManyAndReturnArgs>(args: SelectSubset<T, PlanoAulaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PlanoAula.
     * @param {PlanoAulaUpsertArgs} args - Arguments to update or create a PlanoAula.
     * @example
     * // Update or create a PlanoAula
     * const planoAula = await prisma.planoAula.upsert({
     *   create: {
     *     // ... data to create a PlanoAula
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlanoAula we want to update
     *   }
     * })
     */
    upsert<T extends PlanoAulaUpsertArgs>(args: SelectSubset<T, PlanoAulaUpsertArgs<ExtArgs>>): Prisma__PlanoAulaClient<$Result.GetResult<Prisma.$PlanoAulaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PlanoAulas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaCountArgs} args - Arguments to filter PlanoAulas to count.
     * @example
     * // Count the number of PlanoAulas
     * const count = await prisma.planoAula.count({
     *   where: {
     *     // ... the filter for the PlanoAulas we want to count
     *   }
     * })
    **/
    count<T extends PlanoAulaCountArgs>(
      args?: Subset<T, PlanoAulaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlanoAulaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PlanoAula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlanoAulaAggregateArgs>(args: Subset<T, PlanoAulaAggregateArgs>): Prisma.PrismaPromise<GetPlanoAulaAggregateType<T>>

    /**
     * Group by PlanoAula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanoAulaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlanoAulaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlanoAulaGroupByArgs['orderBy'] }
        : { orderBy?: PlanoAulaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlanoAulaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanoAulaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PlanoAula model
   */
  readonly fields: PlanoAulaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PlanoAula.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlanoAulaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    planejamento<T extends PlanejamentoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlanejamentoDefaultArgs<ExtArgs>>): Prisma__PlanejamentoClient<$Result.GetResult<Prisma.$PlanejamentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PlanoAula model
   */
  interface PlanoAulaFieldRefs {
    readonly id: FieldRef<"PlanoAula", 'Int'>
    readonly planejamentoId: FieldRef<"PlanoAula", 'Int'>
    readonly titulo: FieldRef<"PlanoAula", 'String'>
    readonly objetivo: FieldRef<"PlanoAula", 'String'>
    readonly duracao: FieldRef<"PlanoAula", 'Int'>
    readonly materiais: FieldRef<"PlanoAula", 'String[]'>
    readonly desenvolvimento: FieldRef<"PlanoAula", 'String'>
    readonly avaliacao: FieldRef<"PlanoAula", 'String'>
    readonly data: FieldRef<"PlanoAula", 'DateTime'>
    readonly observacao: FieldRef<"PlanoAula", 'String'>
    readonly professorId: FieldRef<"PlanoAula", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PlanoAula findUnique
   */
  export type PlanoAulaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter, which PlanoAula to fetch.
     */
    where: PlanoAulaWhereUniqueInput
  }

  /**
   * PlanoAula findUniqueOrThrow
   */
  export type PlanoAulaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter, which PlanoAula to fetch.
     */
    where: PlanoAulaWhereUniqueInput
  }

  /**
   * PlanoAula findFirst
   */
  export type PlanoAulaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter, which PlanoAula to fetch.
     */
    where?: PlanoAulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlanoAulas to fetch.
     */
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlanoAulas.
     */
    cursor?: PlanoAulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlanoAulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlanoAulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlanoAulas.
     */
    distinct?: PlanoAulaScalarFieldEnum | PlanoAulaScalarFieldEnum[]
  }

  /**
   * PlanoAula findFirstOrThrow
   */
  export type PlanoAulaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter, which PlanoAula to fetch.
     */
    where?: PlanoAulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlanoAulas to fetch.
     */
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlanoAulas.
     */
    cursor?: PlanoAulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlanoAulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlanoAulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlanoAulas.
     */
    distinct?: PlanoAulaScalarFieldEnum | PlanoAulaScalarFieldEnum[]
  }

  /**
   * PlanoAula findMany
   */
  export type PlanoAulaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter, which PlanoAulas to fetch.
     */
    where?: PlanoAulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlanoAulas to fetch.
     */
    orderBy?: PlanoAulaOrderByWithRelationInput | PlanoAulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PlanoAulas.
     */
    cursor?: PlanoAulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlanoAulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlanoAulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlanoAulas.
     */
    distinct?: PlanoAulaScalarFieldEnum | PlanoAulaScalarFieldEnum[]
  }

  /**
   * PlanoAula create
   */
  export type PlanoAulaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * The data needed to create a PlanoAula.
     */
    data: XOR<PlanoAulaCreateInput, PlanoAulaUncheckedCreateInput>
  }

  /**
   * PlanoAula createMany
   */
  export type PlanoAulaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlanoAulas.
     */
    data: PlanoAulaCreateManyInput | PlanoAulaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlanoAula createManyAndReturn
   */
  export type PlanoAulaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * The data used to create many PlanoAulas.
     */
    data: PlanoAulaCreateManyInput | PlanoAulaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PlanoAula update
   */
  export type PlanoAulaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * The data needed to update a PlanoAula.
     */
    data: XOR<PlanoAulaUpdateInput, PlanoAulaUncheckedUpdateInput>
    /**
     * Choose, which PlanoAula to update.
     */
    where: PlanoAulaWhereUniqueInput
  }

  /**
   * PlanoAula updateMany
   */
  export type PlanoAulaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PlanoAulas.
     */
    data: XOR<PlanoAulaUpdateManyMutationInput, PlanoAulaUncheckedUpdateManyInput>
    /**
     * Filter which PlanoAulas to update
     */
    where?: PlanoAulaWhereInput
    /**
     * Limit how many PlanoAulas to update.
     */
    limit?: number
  }

  /**
   * PlanoAula updateManyAndReturn
   */
  export type PlanoAulaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * The data used to update PlanoAulas.
     */
    data: XOR<PlanoAulaUpdateManyMutationInput, PlanoAulaUncheckedUpdateManyInput>
    /**
     * Filter which PlanoAulas to update
     */
    where?: PlanoAulaWhereInput
    /**
     * Limit how many PlanoAulas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PlanoAula upsert
   */
  export type PlanoAulaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * The filter to search for the PlanoAula to update in case it exists.
     */
    where: PlanoAulaWhereUniqueInput
    /**
     * In case the PlanoAula found by the `where` argument doesn't exist, create a new PlanoAula with this data.
     */
    create: XOR<PlanoAulaCreateInput, PlanoAulaUncheckedCreateInput>
    /**
     * In case the PlanoAula was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlanoAulaUpdateInput, PlanoAulaUncheckedUpdateInput>
  }

  /**
   * PlanoAula delete
   */
  export type PlanoAulaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
    /**
     * Filter which PlanoAula to delete.
     */
    where: PlanoAulaWhereUniqueInput
  }

  /**
   * PlanoAula deleteMany
   */
  export type PlanoAulaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlanoAulas to delete
     */
    where?: PlanoAulaWhereInput
    /**
     * Limit how many PlanoAulas to delete.
     */
    limit?: number
  }

  /**
   * PlanoAula without action
   */
  export type PlanoAulaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanoAula
     */
    select?: PlanoAulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlanoAula
     */
    omit?: PlanoAulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanoAulaInclude<ExtArgs> | null
  }


  /**
   * Model Falta
   */

  export type AggregateFalta = {
    _count: FaltaCountAggregateOutputType | null
    _avg: FaltaAvgAggregateOutputType | null
    _sum: FaltaSumAggregateOutputType | null
    _min: FaltaMinAggregateOutputType | null
    _max: FaltaMaxAggregateOutputType | null
  }

  export type FaltaAvgAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplinaId: number | null
    professorId: number | null
  }

  export type FaltaSumAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplinaId: number | null
    professorId: number | null
  }

  export type FaltaMinAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplinaId: number | null
    professorId: number | null
    data: Date | null
    justificada: boolean | null
    justificativa: string | null
    observacao: string | null
    status: $Enums.StatusFalta | null
    dataRegistro: Date | null
    dataJustificativa: Date | null
  }

  export type FaltaMaxAggregateOutputType = {
    id: number | null
    alunoId: number | null
    turmaId: number | null
    disciplinaId: number | null
    professorId: number | null
    data: Date | null
    justificada: boolean | null
    justificativa: string | null
    observacao: string | null
    status: $Enums.StatusFalta | null
    dataRegistro: Date | null
    dataJustificativa: Date | null
  }

  export type FaltaCountAggregateOutputType = {
    id: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: number
    justificada: number
    justificativa: number
    observacao: number
    status: number
    dataRegistro: number
    dataJustificativa: number
    _all: number
  }


  export type FaltaAvgAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplinaId?: true
    professorId?: true
  }

  export type FaltaSumAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplinaId?: true
    professorId?: true
  }

  export type FaltaMinAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplinaId?: true
    professorId?: true
    data?: true
    justificada?: true
    justificativa?: true
    observacao?: true
    status?: true
    dataRegistro?: true
    dataJustificativa?: true
  }

  export type FaltaMaxAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplinaId?: true
    professorId?: true
    data?: true
    justificada?: true
    justificativa?: true
    observacao?: true
    status?: true
    dataRegistro?: true
    dataJustificativa?: true
  }

  export type FaltaCountAggregateInputType = {
    id?: true
    alunoId?: true
    turmaId?: true
    disciplinaId?: true
    professorId?: true
    data?: true
    justificada?: true
    justificativa?: true
    observacao?: true
    status?: true
    dataRegistro?: true
    dataJustificativa?: true
    _all?: true
  }

  export type FaltaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Falta to aggregate.
     */
    where?: FaltaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faltas to fetch.
     */
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FaltaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faltas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faltas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Faltas
    **/
    _count?: true | FaltaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FaltaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FaltaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FaltaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FaltaMaxAggregateInputType
  }

  export type GetFaltaAggregateType<T extends FaltaAggregateArgs> = {
        [P in keyof T & keyof AggregateFalta]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFalta[P]>
      : GetScalarType<T[P], AggregateFalta[P]>
  }




  export type FaltaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FaltaWhereInput
    orderBy?: FaltaOrderByWithAggregationInput | FaltaOrderByWithAggregationInput[]
    by: FaltaScalarFieldEnum[] | FaltaScalarFieldEnum
    having?: FaltaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FaltaCountAggregateInputType | true
    _avg?: FaltaAvgAggregateInputType
    _sum?: FaltaSumAggregateInputType
    _min?: FaltaMinAggregateInputType
    _max?: FaltaMaxAggregateInputType
  }

  export type FaltaGroupByOutputType = {
    id: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date
    justificada: boolean
    justificativa: string | null
    observacao: string | null
    status: $Enums.StatusFalta
    dataRegistro: Date
    dataJustificativa: Date | null
    _count: FaltaCountAggregateOutputType | null
    _avg: FaltaAvgAggregateOutputType | null
    _sum: FaltaSumAggregateOutputType | null
    _min: FaltaMinAggregateOutputType | null
    _max: FaltaMaxAggregateOutputType | null
  }

  type GetFaltaGroupByPayload<T extends FaltaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FaltaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FaltaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FaltaGroupByOutputType[P]>
            : GetScalarType<T[P], FaltaGroupByOutputType[P]>
        }
      >
    >


  export type FaltaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplinaId?: boolean
    professorId?: boolean
    data?: boolean
    justificada?: boolean
    justificativa?: boolean
    observacao?: boolean
    status?: boolean
    dataRegistro?: boolean
    dataJustificativa?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    usuarios?: boolean | Falta$usuariosArgs<ExtArgs>
    _count?: boolean | FaltaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["falta"]>

  export type FaltaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplinaId?: boolean
    professorId?: boolean
    data?: boolean
    justificada?: boolean
    justificativa?: boolean
    observacao?: boolean
    status?: boolean
    dataRegistro?: boolean
    dataJustificativa?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["falta"]>

  export type FaltaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplinaId?: boolean
    professorId?: boolean
    data?: boolean
    justificada?: boolean
    justificativa?: boolean
    observacao?: boolean
    status?: boolean
    dataRegistro?: boolean
    dataJustificativa?: boolean
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["falta"]>

  export type FaltaSelectScalar = {
    id?: boolean
    alunoId?: boolean
    turmaId?: boolean
    disciplinaId?: boolean
    professorId?: boolean
    data?: boolean
    justificada?: boolean
    justificativa?: boolean
    observacao?: boolean
    status?: boolean
    dataRegistro?: boolean
    dataJustificativa?: boolean
  }

  export type FaltaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "alunoId" | "turmaId" | "disciplinaId" | "professorId" | "data" | "justificada" | "justificativa" | "observacao" | "status" | "dataRegistro" | "dataJustificativa", ExtArgs["result"]["falta"]>
  export type FaltaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
    usuarios?: boolean | Falta$usuariosArgs<ExtArgs>
    _count?: boolean | FaltaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FaltaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }
  export type FaltaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    aluno?: boolean | AlunoDefaultArgs<ExtArgs>
    turma?: boolean | TurmaDefaultArgs<ExtArgs>
    disciplina?: boolean | DisciplinaDefaultArgs<ExtArgs>
    professor?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $FaltaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Falta"
    objects: {
      aluno: Prisma.$AlunoPayload<ExtArgs>
      turma: Prisma.$TurmaPayload<ExtArgs>
      disciplina: Prisma.$DisciplinaPayload<ExtArgs>
      professor: Prisma.$UsuarioPayload<ExtArgs>
      usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      alunoId: number
      turmaId: number
      disciplinaId: number
      professorId: number
      data: Date
      justificada: boolean
      justificativa: string | null
      observacao: string | null
      status: $Enums.StatusFalta
      dataRegistro: Date
      dataJustificativa: Date | null
    }, ExtArgs["result"]["falta"]>
    composites: {}
  }

  type FaltaGetPayload<S extends boolean | null | undefined | FaltaDefaultArgs> = $Result.GetResult<Prisma.$FaltaPayload, S>

  type FaltaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FaltaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FaltaCountAggregateInputType | true
    }

  export interface FaltaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Falta'], meta: { name: 'Falta' } }
    /**
     * Find zero or one Falta that matches the filter.
     * @param {FaltaFindUniqueArgs} args - Arguments to find a Falta
     * @example
     * // Get one Falta
     * const falta = await prisma.falta.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FaltaFindUniqueArgs>(args: SelectSubset<T, FaltaFindUniqueArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Falta that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FaltaFindUniqueOrThrowArgs} args - Arguments to find a Falta
     * @example
     * // Get one Falta
     * const falta = await prisma.falta.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FaltaFindUniqueOrThrowArgs>(args: SelectSubset<T, FaltaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Falta that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaFindFirstArgs} args - Arguments to find a Falta
     * @example
     * // Get one Falta
     * const falta = await prisma.falta.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FaltaFindFirstArgs>(args?: SelectSubset<T, FaltaFindFirstArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Falta that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaFindFirstOrThrowArgs} args - Arguments to find a Falta
     * @example
     * // Get one Falta
     * const falta = await prisma.falta.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FaltaFindFirstOrThrowArgs>(args?: SelectSubset<T, FaltaFindFirstOrThrowArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Faltas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Faltas
     * const faltas = await prisma.falta.findMany()
     * 
     * // Get first 10 Faltas
     * const faltas = await prisma.falta.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const faltaWithIdOnly = await prisma.falta.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FaltaFindManyArgs>(args?: SelectSubset<T, FaltaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Falta.
     * @param {FaltaCreateArgs} args - Arguments to create a Falta.
     * @example
     * // Create one Falta
     * const Falta = await prisma.falta.create({
     *   data: {
     *     // ... data to create a Falta
     *   }
     * })
     * 
     */
    create<T extends FaltaCreateArgs>(args: SelectSubset<T, FaltaCreateArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Faltas.
     * @param {FaltaCreateManyArgs} args - Arguments to create many Faltas.
     * @example
     * // Create many Faltas
     * const falta = await prisma.falta.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FaltaCreateManyArgs>(args?: SelectSubset<T, FaltaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Faltas and returns the data saved in the database.
     * @param {FaltaCreateManyAndReturnArgs} args - Arguments to create many Faltas.
     * @example
     * // Create many Faltas
     * const falta = await prisma.falta.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Faltas and only return the `id`
     * const faltaWithIdOnly = await prisma.falta.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FaltaCreateManyAndReturnArgs>(args?: SelectSubset<T, FaltaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Falta.
     * @param {FaltaDeleteArgs} args - Arguments to delete one Falta.
     * @example
     * // Delete one Falta
     * const Falta = await prisma.falta.delete({
     *   where: {
     *     // ... filter to delete one Falta
     *   }
     * })
     * 
     */
    delete<T extends FaltaDeleteArgs>(args: SelectSubset<T, FaltaDeleteArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Falta.
     * @param {FaltaUpdateArgs} args - Arguments to update one Falta.
     * @example
     * // Update one Falta
     * const falta = await prisma.falta.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FaltaUpdateArgs>(args: SelectSubset<T, FaltaUpdateArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Faltas.
     * @param {FaltaDeleteManyArgs} args - Arguments to filter Faltas to delete.
     * @example
     * // Delete a few Faltas
     * const { count } = await prisma.falta.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FaltaDeleteManyArgs>(args?: SelectSubset<T, FaltaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Faltas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Faltas
     * const falta = await prisma.falta.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FaltaUpdateManyArgs>(args: SelectSubset<T, FaltaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Faltas and returns the data updated in the database.
     * @param {FaltaUpdateManyAndReturnArgs} args - Arguments to update many Faltas.
     * @example
     * // Update many Faltas
     * const falta = await prisma.falta.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Faltas and only return the `id`
     * const faltaWithIdOnly = await prisma.falta.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FaltaUpdateManyAndReturnArgs>(args: SelectSubset<T, FaltaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Falta.
     * @param {FaltaUpsertArgs} args - Arguments to update or create a Falta.
     * @example
     * // Update or create a Falta
     * const falta = await prisma.falta.upsert({
     *   create: {
     *     // ... data to create a Falta
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Falta we want to update
     *   }
     * })
     */
    upsert<T extends FaltaUpsertArgs>(args: SelectSubset<T, FaltaUpsertArgs<ExtArgs>>): Prisma__FaltaClient<$Result.GetResult<Prisma.$FaltaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Faltas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaCountArgs} args - Arguments to filter Faltas to count.
     * @example
     * // Count the number of Faltas
     * const count = await prisma.falta.count({
     *   where: {
     *     // ... the filter for the Faltas we want to count
     *   }
     * })
    **/
    count<T extends FaltaCountArgs>(
      args?: Subset<T, FaltaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FaltaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Falta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FaltaAggregateArgs>(args: Subset<T, FaltaAggregateArgs>): Prisma.PrismaPromise<GetFaltaAggregateType<T>>

    /**
     * Group by Falta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FaltaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FaltaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FaltaGroupByArgs['orderBy'] }
        : { orderBy?: FaltaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FaltaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFaltaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Falta model
   */
  readonly fields: FaltaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Falta.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FaltaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    aluno<T extends AlunoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AlunoDefaultArgs<ExtArgs>>): Prisma__AlunoClient<$Result.GetResult<Prisma.$AlunoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    turma<T extends TurmaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TurmaDefaultArgs<ExtArgs>>): Prisma__TurmaClient<$Result.GetResult<Prisma.$TurmaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    disciplina<T extends DisciplinaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DisciplinaDefaultArgs<ExtArgs>>): Prisma__DisciplinaClient<$Result.GetResult<Prisma.$DisciplinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    professor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    usuarios<T extends Falta$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, Falta$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Falta model
   */
  interface FaltaFieldRefs {
    readonly id: FieldRef<"Falta", 'Int'>
    readonly alunoId: FieldRef<"Falta", 'Int'>
    readonly turmaId: FieldRef<"Falta", 'Int'>
    readonly disciplinaId: FieldRef<"Falta", 'Int'>
    readonly professorId: FieldRef<"Falta", 'Int'>
    readonly data: FieldRef<"Falta", 'DateTime'>
    readonly justificada: FieldRef<"Falta", 'Boolean'>
    readonly justificativa: FieldRef<"Falta", 'String'>
    readonly observacao: FieldRef<"Falta", 'String'>
    readonly status: FieldRef<"Falta", 'StatusFalta'>
    readonly dataRegistro: FieldRef<"Falta", 'DateTime'>
    readonly dataJustificativa: FieldRef<"Falta", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Falta findUnique
   */
  export type FaltaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter, which Falta to fetch.
     */
    where: FaltaWhereUniqueInput
  }

  /**
   * Falta findUniqueOrThrow
   */
  export type FaltaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter, which Falta to fetch.
     */
    where: FaltaWhereUniqueInput
  }

  /**
   * Falta findFirst
   */
  export type FaltaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter, which Falta to fetch.
     */
    where?: FaltaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faltas to fetch.
     */
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Faltas.
     */
    cursor?: FaltaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faltas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faltas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Faltas.
     */
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Falta findFirstOrThrow
   */
  export type FaltaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter, which Falta to fetch.
     */
    where?: FaltaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faltas to fetch.
     */
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Faltas.
     */
    cursor?: FaltaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faltas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faltas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Faltas.
     */
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Falta findMany
   */
  export type FaltaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter, which Faltas to fetch.
     */
    where?: FaltaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faltas to fetch.
     */
    orderBy?: FaltaOrderByWithRelationInput | FaltaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Faltas.
     */
    cursor?: FaltaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faltas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faltas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Faltas.
     */
    distinct?: FaltaScalarFieldEnum | FaltaScalarFieldEnum[]
  }

  /**
   * Falta create
   */
  export type FaltaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * The data needed to create a Falta.
     */
    data: XOR<FaltaCreateInput, FaltaUncheckedCreateInput>
  }

  /**
   * Falta createMany
   */
  export type FaltaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Faltas.
     */
    data: FaltaCreateManyInput | FaltaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Falta createManyAndReturn
   */
  export type FaltaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * The data used to create many Faltas.
     */
    data: FaltaCreateManyInput | FaltaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Falta update
   */
  export type FaltaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * The data needed to update a Falta.
     */
    data: XOR<FaltaUpdateInput, FaltaUncheckedUpdateInput>
    /**
     * Choose, which Falta to update.
     */
    where: FaltaWhereUniqueInput
  }

  /**
   * Falta updateMany
   */
  export type FaltaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Faltas.
     */
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyInput>
    /**
     * Filter which Faltas to update
     */
    where?: FaltaWhereInput
    /**
     * Limit how many Faltas to update.
     */
    limit?: number
  }

  /**
   * Falta updateManyAndReturn
   */
  export type FaltaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * The data used to update Faltas.
     */
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyInput>
    /**
     * Filter which Faltas to update
     */
    where?: FaltaWhereInput
    /**
     * Limit how many Faltas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Falta upsert
   */
  export type FaltaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * The filter to search for the Falta to update in case it exists.
     */
    where: FaltaWhereUniqueInput
    /**
     * In case the Falta found by the `where` argument doesn't exist, create a new Falta with this data.
     */
    create: XOR<FaltaCreateInput, FaltaUncheckedCreateInput>
    /**
     * In case the Falta was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FaltaUpdateInput, FaltaUncheckedUpdateInput>
  }

  /**
   * Falta delete
   */
  export type FaltaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
    /**
     * Filter which Falta to delete.
     */
    where: FaltaWhereUniqueInput
  }

  /**
   * Falta deleteMany
   */
  export type FaltaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Faltas to delete
     */
    where?: FaltaWhereInput
    /**
     * Limit how many Faltas to delete.
     */
    limit?: number
  }

  /**
   * Falta.usuarios
   */
  export type Falta$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Falta without action
   */
  export type FaltaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Falta
     */
    select?: FaltaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Falta
     */
    omit?: FaltaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FaltaInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    email: 'email',
    senha: 'senha',
    role: 'role',
    ativo: 'ativo',
    dataCadastro: 'dataCadastro',
    avatar: 'avatar',
    turmaId: 'turmaId'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const TurmaScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    ano: 'ano',
    turno: 'turno',
    professorId: 'professorId',
    capacidade: 'capacidade',
    ativo: 'ativo',
    dataCriacao: 'dataCriacao'
  };

  export type TurmaScalarFieldEnum = (typeof TurmaScalarFieldEnum)[keyof typeof TurmaScalarFieldEnum]


  export const AlunoScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    dataNascimento: 'dataNascimento',
    genero: 'genero',
    nif: 'nif',
    email: 'email',
    telefone: 'telefone',
    endereco: 'endereco',
    nomePai: 'nomePai',
    nomeMae: 'nomeMae',
    telefoneResponsavel: 'telefoneResponsavel',
    responsavel: 'responsavel',
    contatoResponsavel: 'contatoResponsavel',
    dataInscricao: 'dataInscricao',
    numeroInscricao: 'numeroInscricao',
    statusInscricao: 'statusInscricao',
    observacao: 'observacao',
    ativo: 'ativo'
  };

  export type AlunoScalarFieldEnum = (typeof AlunoScalarFieldEnum)[keyof typeof AlunoScalarFieldEnum]


  export const MatriculaScalarFieldEnum: {
    id: 'id',
    alunoId: 'alunoId',
    turmaId: 'turmaId',
    anoLetivo: 'anoLetivo',
    dataMatricula: 'dataMatricula',
    dataRenovacao: 'dataRenovacao',
    statusMatricula: 'statusMatricula',
    numeroMatricula: 'numeroMatricula',
    valorMensalidade: 'valorMensalidade',
    desconto: 'desconto',
    formaPagamento: 'formaPagamento',
    observacao: 'observacao',
    ativo: 'ativo'
  };

  export type MatriculaScalarFieldEnum = (typeof MatriculaScalarFieldEnum)[keyof typeof MatriculaScalarFieldEnum]


  export const NotaScalarFieldEnum: {
    id: 'id',
    alunoId: 'alunoId',
    turmaId: 'turmaId',
    disciplina: 'disciplina',
    bimestre: 'bimestre',
    valor: 'valor',
    peso: 'peso',
    dataLancamento: 'dataLancamento',
    professorId: 'professorId',
    observacao: 'observacao'
  };

  export type NotaScalarFieldEnum = (typeof NotaScalarFieldEnum)[keyof typeof NotaScalarFieldEnum]


  export const FuncionarioScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    email: 'email',
    telefone: 'telefone',
    nif: 'nif',
    dataNascimento: 'dataNascimento',
    cargo: 'cargo',
    departamento: 'departamento',
    salario: 'salario',
    dataAdmissao: 'dataAdmissao',
    dataDemissao: 'dataDemissao',
    ativo: 'ativo',
    role: 'role',
    formacao: 'formacao',
    especialidade: 'especialidade',
    observacao: 'observacao'
  };

  export type FuncionarioScalarFieldEnum = (typeof FuncionarioScalarFieldEnum)[keyof typeof FuncionarioScalarFieldEnum]


  export const DisciplinaScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    codigo: 'codigo',
    descricao: 'descricao',
    cargaHoraria: 'cargaHoraria',
    ativo: 'ativo',
    dataCriacao: 'dataCriacao'
  };

  export type DisciplinaScalarFieldEnum = (typeof DisciplinaScalarFieldEnum)[keyof typeof DisciplinaScalarFieldEnum]


  export const ProfessorDisciplinaScalarFieldEnum: {
    professorId: 'professorId',
    disciplinaId: 'disciplinaId',
    turmaId: 'turmaId',
    anoLetivo: 'anoLetivo'
  };

  export type ProfessorDisciplinaScalarFieldEnum = (typeof ProfessorDisciplinaScalarFieldEnum)[keyof typeof ProfessorDisciplinaScalarFieldEnum]


  export const PlanejamentoScalarFieldEnum: {
    id: 'id',
    disciplinaId: 'disciplinaId',
    turmaId: 'turmaId',
    professorId: 'professorId',
    bimestre: 'bimestre',
    anoLetivo: 'anoLetivo',
    objetivos: 'objetivos',
    conteudos: 'conteudos',
    metodologia: 'metodologia',
    recursos: 'recursos',
    avaliacao: 'avaliacao',
    cronograma: 'cronograma',
    observacao: 'observacao',
    status: 'status',
    dataCriacao: 'dataCriacao',
    dataPublicacao: 'dataPublicacao',
    ultimaAtualizacao: 'ultimaAtualizacao'
  };

  export type PlanejamentoScalarFieldEnum = (typeof PlanejamentoScalarFieldEnum)[keyof typeof PlanejamentoScalarFieldEnum]


  export const PlanoAulaScalarFieldEnum: {
    id: 'id',
    planejamentoId: 'planejamentoId',
    titulo: 'titulo',
    objetivo: 'objetivo',
    duracao: 'duracao',
    materiais: 'materiais',
    desenvolvimento: 'desenvolvimento',
    avaliacao: 'avaliacao',
    data: 'data',
    observacao: 'observacao',
    professorId: 'professorId'
  };

  export type PlanoAulaScalarFieldEnum = (typeof PlanoAulaScalarFieldEnum)[keyof typeof PlanoAulaScalarFieldEnum]


  export const FaltaScalarFieldEnum: {
    id: 'id',
    alunoId: 'alunoId',
    turmaId: 'turmaId',
    disciplinaId: 'disciplinaId',
    professorId: 'professorId',
    data: 'data',
    justificada: 'justificada',
    justificativa: 'justificativa',
    observacao: 'observacao',
    status: 'status',
    dataRegistro: 'dataRegistro',
    dataJustificativa: 'dataJustificativa'
  };

  export type FaltaScalarFieldEnum = (typeof FaltaScalarFieldEnum)[keyof typeof FaltaScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Turno'
   */
  export type EnumTurnoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Turno'>
    


  /**
   * Reference to a field of type 'Turno[]'
   */
  export type ListEnumTurnoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Turno[]'>
    


  /**
   * Reference to a field of type 'Genero'
   */
  export type EnumGeneroFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Genero'>
    


  /**
   * Reference to a field of type 'Genero[]'
   */
  export type ListEnumGeneroFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Genero[]'>
    


  /**
   * Reference to a field of type 'StatusInscricao'
   */
  export type EnumStatusInscricaoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusInscricao'>
    


  /**
   * Reference to a field of type 'StatusInscricao[]'
   */
  export type ListEnumStatusInscricaoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusInscricao[]'>
    


  /**
   * Reference to a field of type 'StatusMatricula'
   */
  export type EnumStatusMatriculaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMatricula'>
    


  /**
   * Reference to a field of type 'StatusMatricula[]'
   */
  export type ListEnumStatusMatriculaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMatricula[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'RhRole'
   */
  export type EnumRhRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RhRole'>
    


  /**
   * Reference to a field of type 'RhRole[]'
   */
  export type ListEnumRhRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RhRole[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'StatusPlanejamento'
   */
  export type EnumStatusPlanejamentoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusPlanejamento'>
    


  /**
   * Reference to a field of type 'StatusPlanejamento[]'
   */
  export type ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusPlanejamento[]'>
    


  /**
   * Reference to a field of type 'StatusFalta'
   */
  export type EnumStatusFaltaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusFalta'>
    


  /**
   * Reference to a field of type 'StatusFalta[]'
   */
  export type ListEnumStatusFaltaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusFalta[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: IntFilter<"Usuario"> | number
    nome?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    senha?: StringFilter<"Usuario"> | string
    role?: EnumUserRoleFilter<"Usuario"> | $Enums.UserRole
    ativo?: BoolFilter<"Usuario"> | boolean
    dataCadastro?: DateTimeFilter<"Usuario"> | Date | string
    avatar?: StringNullableFilter<"Usuario"> | string | null
    turmaId?: IntNullableFilter<"Usuario"> | number | null
    turma?: XOR<TurmaNullableScalarRelationFilter, TurmaWhereInput> | null
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltasAluno?: FaltaListRelationFilter
    faltasProfessor?: FaltaListRelationFilter
    planosAula?: PlanoAulaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
    professorDisciplinas?: ProfessorDisciplinaListRelationFilter
    turmas?: TurmaListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    senha?: SortOrder
    role?: SortOrder
    ativo?: SortOrder
    dataCadastro?: SortOrder
    avatar?: SortOrderInput | SortOrder
    turmaId?: SortOrderInput | SortOrder
    turma?: TurmaOrderByWithRelationInput
    matriculas?: MatriculaOrderByRelationAggregateInput
    notas?: NotaOrderByRelationAggregateInput
    faltasAluno?: FaltaOrderByRelationAggregateInput
    faltasProfessor?: FaltaOrderByRelationAggregateInput
    planosAula?: PlanoAulaOrderByRelationAggregateInput
    planejamentos?: PlanejamentoOrderByRelationAggregateInput
    professorDisciplinas?: ProfessorDisciplinaOrderByRelationAggregateInput
    turmas?: TurmaOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    nome?: StringFilter<"Usuario"> | string
    senha?: StringFilter<"Usuario"> | string
    role?: EnumUserRoleFilter<"Usuario"> | $Enums.UserRole
    ativo?: BoolFilter<"Usuario"> | boolean
    dataCadastro?: DateTimeFilter<"Usuario"> | Date | string
    avatar?: StringNullableFilter<"Usuario"> | string | null
    turmaId?: IntNullableFilter<"Usuario"> | number | null
    turma?: XOR<TurmaNullableScalarRelationFilter, TurmaWhereInput> | null
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltasAluno?: FaltaListRelationFilter
    faltasProfessor?: FaltaListRelationFilter
    planosAula?: PlanoAulaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
    professorDisciplinas?: ProfessorDisciplinaListRelationFilter
    turmas?: TurmaListRelationFilter
  }, "id" | "email">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    senha?: SortOrder
    role?: SortOrder
    ativo?: SortOrder
    dataCadastro?: SortOrder
    avatar?: SortOrderInput | SortOrder
    turmaId?: SortOrderInput | SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _avg?: UsuarioAvgOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
    _sum?: UsuarioSumOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Usuario"> | number
    nome?: StringWithAggregatesFilter<"Usuario"> | string
    email?: StringWithAggregatesFilter<"Usuario"> | string
    senha?: StringWithAggregatesFilter<"Usuario"> | string
    role?: EnumUserRoleWithAggregatesFilter<"Usuario"> | $Enums.UserRole
    ativo?: BoolWithAggregatesFilter<"Usuario"> | boolean
    dataCadastro?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
    avatar?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    turmaId?: IntNullableWithAggregatesFilter<"Usuario"> | number | null
  }

  export type TurmaWhereInput = {
    AND?: TurmaWhereInput | TurmaWhereInput[]
    OR?: TurmaWhereInput[]
    NOT?: TurmaWhereInput | TurmaWhereInput[]
    id?: IntFilter<"Turma"> | number
    nome?: StringFilter<"Turma"> | string
    ano?: IntFilter<"Turma"> | number
    turno?: EnumTurnoFilter<"Turma"> | $Enums.Turno
    professorId?: IntFilter<"Turma"> | number
    capacidade?: IntFilter<"Turma"> | number
    ativo?: BoolFilter<"Turma"> | boolean
    dataCriacao?: DateTimeFilter<"Turma"> | Date | string
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    alunos?: UsuarioListRelationFilter
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltas?: FaltaListRelationFilter
    professorDisciplinas?: ProfessorDisciplinaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
  }

  export type TurmaOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    ano?: SortOrder
    turno?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
    professor?: UsuarioOrderByWithRelationInput
    alunos?: UsuarioOrderByRelationAggregateInput
    matriculas?: MatriculaOrderByRelationAggregateInput
    notas?: NotaOrderByRelationAggregateInput
    faltas?: FaltaOrderByRelationAggregateInput
    professorDisciplinas?: ProfessorDisciplinaOrderByRelationAggregateInput
    planejamentos?: PlanejamentoOrderByRelationAggregateInput
  }

  export type TurmaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TurmaWhereInput | TurmaWhereInput[]
    OR?: TurmaWhereInput[]
    NOT?: TurmaWhereInput | TurmaWhereInput[]
    nome?: StringFilter<"Turma"> | string
    ano?: IntFilter<"Turma"> | number
    turno?: EnumTurnoFilter<"Turma"> | $Enums.Turno
    professorId?: IntFilter<"Turma"> | number
    capacidade?: IntFilter<"Turma"> | number
    ativo?: BoolFilter<"Turma"> | boolean
    dataCriacao?: DateTimeFilter<"Turma"> | Date | string
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    alunos?: UsuarioListRelationFilter
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltas?: FaltaListRelationFilter
    professorDisciplinas?: ProfessorDisciplinaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
  }, "id">

  export type TurmaOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    ano?: SortOrder
    turno?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
    _count?: TurmaCountOrderByAggregateInput
    _avg?: TurmaAvgOrderByAggregateInput
    _max?: TurmaMaxOrderByAggregateInput
    _min?: TurmaMinOrderByAggregateInput
    _sum?: TurmaSumOrderByAggregateInput
  }

  export type TurmaScalarWhereWithAggregatesInput = {
    AND?: TurmaScalarWhereWithAggregatesInput | TurmaScalarWhereWithAggregatesInput[]
    OR?: TurmaScalarWhereWithAggregatesInput[]
    NOT?: TurmaScalarWhereWithAggregatesInput | TurmaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Turma"> | number
    nome?: StringWithAggregatesFilter<"Turma"> | string
    ano?: IntWithAggregatesFilter<"Turma"> | number
    turno?: EnumTurnoWithAggregatesFilter<"Turma"> | $Enums.Turno
    professorId?: IntWithAggregatesFilter<"Turma"> | number
    capacidade?: IntWithAggregatesFilter<"Turma"> | number
    ativo?: BoolWithAggregatesFilter<"Turma"> | boolean
    dataCriacao?: DateTimeWithAggregatesFilter<"Turma"> | Date | string
  }

  export type AlunoWhereInput = {
    AND?: AlunoWhereInput | AlunoWhereInput[]
    OR?: AlunoWhereInput[]
    NOT?: AlunoWhereInput | AlunoWhereInput[]
    id?: IntFilter<"Aluno"> | number
    nome?: StringFilter<"Aluno"> | string
    dataNascimento?: DateTimeFilter<"Aluno"> | Date | string
    genero?: EnumGeneroFilter<"Aluno"> | $Enums.Genero
    nif?: StringFilter<"Aluno"> | string
    email?: StringFilter<"Aluno"> | string
    telefone?: StringFilter<"Aluno"> | string
    endereco?: StringFilter<"Aluno"> | string
    nomePai?: StringFilter<"Aluno"> | string
    nomeMae?: StringFilter<"Aluno"> | string
    telefoneResponsavel?: StringFilter<"Aluno"> | string
    responsavel?: StringFilter<"Aluno"> | string
    contatoResponsavel?: StringFilter<"Aluno"> | string
    dataInscricao?: DateTimeFilter<"Aluno"> | Date | string
    numeroInscricao?: StringFilter<"Aluno"> | string
    statusInscricao?: EnumStatusInscricaoFilter<"Aluno"> | $Enums.StatusInscricao
    observacao?: StringNullableFilter<"Aluno"> | string | null
    ativo?: BoolFilter<"Aluno"> | boolean
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltas?: FaltaListRelationFilter
  }

  export type AlunoOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    dataNascimento?: SortOrder
    genero?: SortOrder
    nif?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    nomePai?: SortOrder
    nomeMae?: SortOrder
    telefoneResponsavel?: SortOrder
    responsavel?: SortOrder
    contatoResponsavel?: SortOrder
    dataInscricao?: SortOrder
    numeroInscricao?: SortOrder
    statusInscricao?: SortOrder
    observacao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    matriculas?: MatriculaOrderByRelationAggregateInput
    notas?: NotaOrderByRelationAggregateInput
    faltas?: FaltaOrderByRelationAggregateInput
  }

  export type AlunoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nif?: string
    email?: string
    numeroInscricao?: string
    AND?: AlunoWhereInput | AlunoWhereInput[]
    OR?: AlunoWhereInput[]
    NOT?: AlunoWhereInput | AlunoWhereInput[]
    nome?: StringFilter<"Aluno"> | string
    dataNascimento?: DateTimeFilter<"Aluno"> | Date | string
    genero?: EnumGeneroFilter<"Aluno"> | $Enums.Genero
    telefone?: StringFilter<"Aluno"> | string
    endereco?: StringFilter<"Aluno"> | string
    nomePai?: StringFilter<"Aluno"> | string
    nomeMae?: StringFilter<"Aluno"> | string
    telefoneResponsavel?: StringFilter<"Aluno"> | string
    responsavel?: StringFilter<"Aluno"> | string
    contatoResponsavel?: StringFilter<"Aluno"> | string
    dataInscricao?: DateTimeFilter<"Aluno"> | Date | string
    statusInscricao?: EnumStatusInscricaoFilter<"Aluno"> | $Enums.StatusInscricao
    observacao?: StringNullableFilter<"Aluno"> | string | null
    ativo?: BoolFilter<"Aluno"> | boolean
    matriculas?: MatriculaListRelationFilter
    notas?: NotaListRelationFilter
    faltas?: FaltaListRelationFilter
  }, "id" | "nif" | "email" | "numeroInscricao">

  export type AlunoOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    dataNascimento?: SortOrder
    genero?: SortOrder
    nif?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    nomePai?: SortOrder
    nomeMae?: SortOrder
    telefoneResponsavel?: SortOrder
    responsavel?: SortOrder
    contatoResponsavel?: SortOrder
    dataInscricao?: SortOrder
    numeroInscricao?: SortOrder
    statusInscricao?: SortOrder
    observacao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    _count?: AlunoCountOrderByAggregateInput
    _avg?: AlunoAvgOrderByAggregateInput
    _max?: AlunoMaxOrderByAggregateInput
    _min?: AlunoMinOrderByAggregateInput
    _sum?: AlunoSumOrderByAggregateInput
  }

  export type AlunoScalarWhereWithAggregatesInput = {
    AND?: AlunoScalarWhereWithAggregatesInput | AlunoScalarWhereWithAggregatesInput[]
    OR?: AlunoScalarWhereWithAggregatesInput[]
    NOT?: AlunoScalarWhereWithAggregatesInput | AlunoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Aluno"> | number
    nome?: StringWithAggregatesFilter<"Aluno"> | string
    dataNascimento?: DateTimeWithAggregatesFilter<"Aluno"> | Date | string
    genero?: EnumGeneroWithAggregatesFilter<"Aluno"> | $Enums.Genero
    nif?: StringWithAggregatesFilter<"Aluno"> | string
    email?: StringWithAggregatesFilter<"Aluno"> | string
    telefone?: StringWithAggregatesFilter<"Aluno"> | string
    endereco?: StringWithAggregatesFilter<"Aluno"> | string
    nomePai?: StringWithAggregatesFilter<"Aluno"> | string
    nomeMae?: StringWithAggregatesFilter<"Aluno"> | string
    telefoneResponsavel?: StringWithAggregatesFilter<"Aluno"> | string
    responsavel?: StringWithAggregatesFilter<"Aluno"> | string
    contatoResponsavel?: StringWithAggregatesFilter<"Aluno"> | string
    dataInscricao?: DateTimeWithAggregatesFilter<"Aluno"> | Date | string
    numeroInscricao?: StringWithAggregatesFilter<"Aluno"> | string
    statusInscricao?: EnumStatusInscricaoWithAggregatesFilter<"Aluno"> | $Enums.StatusInscricao
    observacao?: StringNullableWithAggregatesFilter<"Aluno"> | string | null
    ativo?: BoolWithAggregatesFilter<"Aluno"> | boolean
  }

  export type MatriculaWhereInput = {
    AND?: MatriculaWhereInput | MatriculaWhereInput[]
    OR?: MatriculaWhereInput[]
    NOT?: MatriculaWhereInput | MatriculaWhereInput[]
    id?: IntFilter<"Matricula"> | number
    alunoId?: IntFilter<"Matricula"> | number
    turmaId?: IntFilter<"Matricula"> | number
    anoLetivo?: IntFilter<"Matricula"> | number
    dataMatricula?: DateTimeFilter<"Matricula"> | Date | string
    dataRenovacao?: DateTimeNullableFilter<"Matricula"> | Date | string | null
    statusMatricula?: EnumStatusMatriculaFilter<"Matricula"> | $Enums.StatusMatricula
    numeroMatricula?: StringFilter<"Matricula"> | string
    valorMensalidade?: DecimalFilter<"Matricula"> | Decimal | DecimalJsLike | number | string
    desconto?: DecimalNullableFilter<"Matricula"> | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFilter<"Matricula"> | string
    observacao?: StringNullableFilter<"Matricula"> | string | null
    ativo?: BoolFilter<"Matricula"> | boolean
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    usuarios?: UsuarioListRelationFilter
  }

  export type MatriculaOrderByWithRelationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    dataMatricula?: SortOrder
    dataRenovacao?: SortOrderInput | SortOrder
    statusMatricula?: SortOrder
    numeroMatricula?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrderInput | SortOrder
    formaPagamento?: SortOrder
    observacao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    aluno?: AlunoOrderByWithRelationInput
    turma?: TurmaOrderByWithRelationInput
    usuarios?: UsuarioOrderByRelationAggregateInput
  }

  export type MatriculaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    numeroMatricula?: string
    AND?: MatriculaWhereInput | MatriculaWhereInput[]
    OR?: MatriculaWhereInput[]
    NOT?: MatriculaWhereInput | MatriculaWhereInput[]
    alunoId?: IntFilter<"Matricula"> | number
    turmaId?: IntFilter<"Matricula"> | number
    anoLetivo?: IntFilter<"Matricula"> | number
    dataMatricula?: DateTimeFilter<"Matricula"> | Date | string
    dataRenovacao?: DateTimeNullableFilter<"Matricula"> | Date | string | null
    statusMatricula?: EnumStatusMatriculaFilter<"Matricula"> | $Enums.StatusMatricula
    valorMensalidade?: DecimalFilter<"Matricula"> | Decimal | DecimalJsLike | number | string
    desconto?: DecimalNullableFilter<"Matricula"> | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFilter<"Matricula"> | string
    observacao?: StringNullableFilter<"Matricula"> | string | null
    ativo?: BoolFilter<"Matricula"> | boolean
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    usuarios?: UsuarioListRelationFilter
  }, "id" | "numeroMatricula">

  export type MatriculaOrderByWithAggregationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    dataMatricula?: SortOrder
    dataRenovacao?: SortOrderInput | SortOrder
    statusMatricula?: SortOrder
    numeroMatricula?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrderInput | SortOrder
    formaPagamento?: SortOrder
    observacao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    _count?: MatriculaCountOrderByAggregateInput
    _avg?: MatriculaAvgOrderByAggregateInput
    _max?: MatriculaMaxOrderByAggregateInput
    _min?: MatriculaMinOrderByAggregateInput
    _sum?: MatriculaSumOrderByAggregateInput
  }

  export type MatriculaScalarWhereWithAggregatesInput = {
    AND?: MatriculaScalarWhereWithAggregatesInput | MatriculaScalarWhereWithAggregatesInput[]
    OR?: MatriculaScalarWhereWithAggregatesInput[]
    NOT?: MatriculaScalarWhereWithAggregatesInput | MatriculaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Matricula"> | number
    alunoId?: IntWithAggregatesFilter<"Matricula"> | number
    turmaId?: IntWithAggregatesFilter<"Matricula"> | number
    anoLetivo?: IntWithAggregatesFilter<"Matricula"> | number
    dataMatricula?: DateTimeWithAggregatesFilter<"Matricula"> | Date | string
    dataRenovacao?: DateTimeNullableWithAggregatesFilter<"Matricula"> | Date | string | null
    statusMatricula?: EnumStatusMatriculaWithAggregatesFilter<"Matricula"> | $Enums.StatusMatricula
    numeroMatricula?: StringWithAggregatesFilter<"Matricula"> | string
    valorMensalidade?: DecimalWithAggregatesFilter<"Matricula"> | Decimal | DecimalJsLike | number | string
    desconto?: DecimalNullableWithAggregatesFilter<"Matricula"> | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringWithAggregatesFilter<"Matricula"> | string
    observacao?: StringNullableWithAggregatesFilter<"Matricula"> | string | null
    ativo?: BoolWithAggregatesFilter<"Matricula"> | boolean
  }

  export type NotaWhereInput = {
    AND?: NotaWhereInput | NotaWhereInput[]
    OR?: NotaWhereInput[]
    NOT?: NotaWhereInput | NotaWhereInput[]
    id?: IntFilter<"Nota"> | number
    alunoId?: IntFilter<"Nota"> | number
    turmaId?: IntFilter<"Nota"> | number
    disciplina?: StringFilter<"Nota"> | string
    bimestre?: IntFilter<"Nota"> | number
    valor?: DecimalFilter<"Nota"> | Decimal | DecimalJsLike | number | string
    peso?: DecimalNullableFilter<"Nota"> | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFilter<"Nota"> | Date | string
    professorId?: IntFilter<"Nota"> | number
    observacao?: StringNullableFilter<"Nota"> | string | null
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type NotaOrderByWithRelationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplina?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrderInput | SortOrder
    dataLancamento?: SortOrder
    professorId?: SortOrder
    observacao?: SortOrderInput | SortOrder
    aluno?: AlunoOrderByWithRelationInput
    turma?: TurmaOrderByWithRelationInput
    professor?: UsuarioOrderByWithRelationInput
  }

  export type NotaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    alunoId_turmaId_disciplina_bimestre?: NotaAlunoIdTurmaIdDisciplinaBimestreCompoundUniqueInput
    AND?: NotaWhereInput | NotaWhereInput[]
    OR?: NotaWhereInput[]
    NOT?: NotaWhereInput | NotaWhereInput[]
    alunoId?: IntFilter<"Nota"> | number
    turmaId?: IntFilter<"Nota"> | number
    disciplina?: StringFilter<"Nota"> | string
    bimestre?: IntFilter<"Nota"> | number
    valor?: DecimalFilter<"Nota"> | Decimal | DecimalJsLike | number | string
    peso?: DecimalNullableFilter<"Nota"> | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFilter<"Nota"> | Date | string
    professorId?: IntFilter<"Nota"> | number
    observacao?: StringNullableFilter<"Nota"> | string | null
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id" | "alunoId_turmaId_disciplina_bimestre">

  export type NotaOrderByWithAggregationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplina?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrderInput | SortOrder
    dataLancamento?: SortOrder
    professorId?: SortOrder
    observacao?: SortOrderInput | SortOrder
    _count?: NotaCountOrderByAggregateInput
    _avg?: NotaAvgOrderByAggregateInput
    _max?: NotaMaxOrderByAggregateInput
    _min?: NotaMinOrderByAggregateInput
    _sum?: NotaSumOrderByAggregateInput
  }

  export type NotaScalarWhereWithAggregatesInput = {
    AND?: NotaScalarWhereWithAggregatesInput | NotaScalarWhereWithAggregatesInput[]
    OR?: NotaScalarWhereWithAggregatesInput[]
    NOT?: NotaScalarWhereWithAggregatesInput | NotaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Nota"> | number
    alunoId?: IntWithAggregatesFilter<"Nota"> | number
    turmaId?: IntWithAggregatesFilter<"Nota"> | number
    disciplina?: StringWithAggregatesFilter<"Nota"> | string
    bimestre?: IntWithAggregatesFilter<"Nota"> | number
    valor?: DecimalWithAggregatesFilter<"Nota"> | Decimal | DecimalJsLike | number | string
    peso?: DecimalNullableWithAggregatesFilter<"Nota"> | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeWithAggregatesFilter<"Nota"> | Date | string
    professorId?: IntWithAggregatesFilter<"Nota"> | number
    observacao?: StringNullableWithAggregatesFilter<"Nota"> | string | null
  }

  export type FuncionarioWhereInput = {
    AND?: FuncionarioWhereInput | FuncionarioWhereInput[]
    OR?: FuncionarioWhereInput[]
    NOT?: FuncionarioWhereInput | FuncionarioWhereInput[]
    id?: IntFilter<"Funcionario"> | number
    nome?: StringFilter<"Funcionario"> | string
    email?: StringFilter<"Funcionario"> | string
    telefone?: StringFilter<"Funcionario"> | string
    nif?: StringFilter<"Funcionario"> | string
    dataNascimento?: DateTimeFilter<"Funcionario"> | Date | string
    cargo?: StringFilter<"Funcionario"> | string
    departamento?: StringFilter<"Funcionario"> | string
    salario?: DecimalFilter<"Funcionario"> | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFilter<"Funcionario"> | Date | string
    dataDemissao?: DateTimeNullableFilter<"Funcionario"> | Date | string | null
    ativo?: BoolFilter<"Funcionario"> | boolean
    role?: EnumRhRoleFilter<"Funcionario"> | $Enums.RhRole
    formacao?: StringNullableFilter<"Funcionario"> | string | null
    especialidade?: StringNullableFilter<"Funcionario"> | string | null
    observacao?: StringNullableFilter<"Funcionario"> | string | null
  }

  export type FuncionarioOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    nif?: SortOrder
    dataNascimento?: SortOrder
    cargo?: SortOrder
    departamento?: SortOrder
    salario?: SortOrder
    dataAdmissao?: SortOrder
    dataDemissao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    role?: SortOrder
    formacao?: SortOrderInput | SortOrder
    especialidade?: SortOrderInput | SortOrder
    observacao?: SortOrderInput | SortOrder
  }

  export type FuncionarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    nif?: string
    AND?: FuncionarioWhereInput | FuncionarioWhereInput[]
    OR?: FuncionarioWhereInput[]
    NOT?: FuncionarioWhereInput | FuncionarioWhereInput[]
    nome?: StringFilter<"Funcionario"> | string
    telefone?: StringFilter<"Funcionario"> | string
    dataNascimento?: DateTimeFilter<"Funcionario"> | Date | string
    cargo?: StringFilter<"Funcionario"> | string
    departamento?: StringFilter<"Funcionario"> | string
    salario?: DecimalFilter<"Funcionario"> | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFilter<"Funcionario"> | Date | string
    dataDemissao?: DateTimeNullableFilter<"Funcionario"> | Date | string | null
    ativo?: BoolFilter<"Funcionario"> | boolean
    role?: EnumRhRoleFilter<"Funcionario"> | $Enums.RhRole
    formacao?: StringNullableFilter<"Funcionario"> | string | null
    especialidade?: StringNullableFilter<"Funcionario"> | string | null
    observacao?: StringNullableFilter<"Funcionario"> | string | null
  }, "id" | "email" | "nif">

  export type FuncionarioOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    nif?: SortOrder
    dataNascimento?: SortOrder
    cargo?: SortOrder
    departamento?: SortOrder
    salario?: SortOrder
    dataAdmissao?: SortOrder
    dataDemissao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    role?: SortOrder
    formacao?: SortOrderInput | SortOrder
    especialidade?: SortOrderInput | SortOrder
    observacao?: SortOrderInput | SortOrder
    _count?: FuncionarioCountOrderByAggregateInput
    _avg?: FuncionarioAvgOrderByAggregateInput
    _max?: FuncionarioMaxOrderByAggregateInput
    _min?: FuncionarioMinOrderByAggregateInput
    _sum?: FuncionarioSumOrderByAggregateInput
  }

  export type FuncionarioScalarWhereWithAggregatesInput = {
    AND?: FuncionarioScalarWhereWithAggregatesInput | FuncionarioScalarWhereWithAggregatesInput[]
    OR?: FuncionarioScalarWhereWithAggregatesInput[]
    NOT?: FuncionarioScalarWhereWithAggregatesInput | FuncionarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Funcionario"> | number
    nome?: StringWithAggregatesFilter<"Funcionario"> | string
    email?: StringWithAggregatesFilter<"Funcionario"> | string
    telefone?: StringWithAggregatesFilter<"Funcionario"> | string
    nif?: StringWithAggregatesFilter<"Funcionario"> | string
    dataNascimento?: DateTimeWithAggregatesFilter<"Funcionario"> | Date | string
    cargo?: StringWithAggregatesFilter<"Funcionario"> | string
    departamento?: StringWithAggregatesFilter<"Funcionario"> | string
    salario?: DecimalWithAggregatesFilter<"Funcionario"> | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeWithAggregatesFilter<"Funcionario"> | Date | string
    dataDemissao?: DateTimeNullableWithAggregatesFilter<"Funcionario"> | Date | string | null
    ativo?: BoolWithAggregatesFilter<"Funcionario"> | boolean
    role?: EnumRhRoleWithAggregatesFilter<"Funcionario"> | $Enums.RhRole
    formacao?: StringNullableWithAggregatesFilter<"Funcionario"> | string | null
    especialidade?: StringNullableWithAggregatesFilter<"Funcionario"> | string | null
    observacao?: StringNullableWithAggregatesFilter<"Funcionario"> | string | null
  }

  export type DisciplinaWhereInput = {
    AND?: DisciplinaWhereInput | DisciplinaWhereInput[]
    OR?: DisciplinaWhereInput[]
    NOT?: DisciplinaWhereInput | DisciplinaWhereInput[]
    id?: IntFilter<"Disciplina"> | number
    nome?: StringFilter<"Disciplina"> | string
    codigo?: StringFilter<"Disciplina"> | string
    descricao?: StringFilter<"Disciplina"> | string
    cargaHoraria?: IntFilter<"Disciplina"> | number
    ativo?: BoolFilter<"Disciplina"> | boolean
    dataCriacao?: DateTimeFilter<"Disciplina"> | Date | string
    professores?: ProfessorDisciplinaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
    faltas?: FaltaListRelationFilter
  }

  export type DisciplinaOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    descricao?: SortOrder
    cargaHoraria?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
    professores?: ProfessorDisciplinaOrderByRelationAggregateInput
    planejamentos?: PlanejamentoOrderByRelationAggregateInput
    faltas?: FaltaOrderByRelationAggregateInput
  }

  export type DisciplinaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    codigo?: string
    AND?: DisciplinaWhereInput | DisciplinaWhereInput[]
    OR?: DisciplinaWhereInput[]
    NOT?: DisciplinaWhereInput | DisciplinaWhereInput[]
    nome?: StringFilter<"Disciplina"> | string
    descricao?: StringFilter<"Disciplina"> | string
    cargaHoraria?: IntFilter<"Disciplina"> | number
    ativo?: BoolFilter<"Disciplina"> | boolean
    dataCriacao?: DateTimeFilter<"Disciplina"> | Date | string
    professores?: ProfessorDisciplinaListRelationFilter
    planejamentos?: PlanejamentoListRelationFilter
    faltas?: FaltaListRelationFilter
  }, "id" | "codigo">

  export type DisciplinaOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    descricao?: SortOrder
    cargaHoraria?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
    _count?: DisciplinaCountOrderByAggregateInput
    _avg?: DisciplinaAvgOrderByAggregateInput
    _max?: DisciplinaMaxOrderByAggregateInput
    _min?: DisciplinaMinOrderByAggregateInput
    _sum?: DisciplinaSumOrderByAggregateInput
  }

  export type DisciplinaScalarWhereWithAggregatesInput = {
    AND?: DisciplinaScalarWhereWithAggregatesInput | DisciplinaScalarWhereWithAggregatesInput[]
    OR?: DisciplinaScalarWhereWithAggregatesInput[]
    NOT?: DisciplinaScalarWhereWithAggregatesInput | DisciplinaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Disciplina"> | number
    nome?: StringWithAggregatesFilter<"Disciplina"> | string
    codigo?: StringWithAggregatesFilter<"Disciplina"> | string
    descricao?: StringWithAggregatesFilter<"Disciplina"> | string
    cargaHoraria?: IntWithAggregatesFilter<"Disciplina"> | number
    ativo?: BoolWithAggregatesFilter<"Disciplina"> | boolean
    dataCriacao?: DateTimeWithAggregatesFilter<"Disciplina"> | Date | string
  }

  export type ProfessorDisciplinaWhereInput = {
    AND?: ProfessorDisciplinaWhereInput | ProfessorDisciplinaWhereInput[]
    OR?: ProfessorDisciplinaWhereInput[]
    NOT?: ProfessorDisciplinaWhereInput | ProfessorDisciplinaWhereInput[]
    professorId?: IntFilter<"ProfessorDisciplina"> | number
    disciplinaId?: IntFilter<"ProfessorDisciplina"> | number
    turmaId?: IntFilter<"ProfessorDisciplina"> | number
    anoLetivo?: IntFilter<"ProfessorDisciplina"> | number
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
  }

  export type ProfessorDisciplinaOrderByWithRelationInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    professor?: UsuarioOrderByWithRelationInput
    disciplina?: DisciplinaOrderByWithRelationInput
    turma?: TurmaOrderByWithRelationInput
  }

  export type ProfessorDisciplinaWhereUniqueInput = Prisma.AtLeast<{
    professorId_disciplinaId_turmaId_anoLetivo?: ProfessorDisciplinaProfessorIdDisciplinaIdTurmaIdAnoLetivoCompoundUniqueInput
    AND?: ProfessorDisciplinaWhereInput | ProfessorDisciplinaWhereInput[]
    OR?: ProfessorDisciplinaWhereInput[]
    NOT?: ProfessorDisciplinaWhereInput | ProfessorDisciplinaWhereInput[]
    professorId?: IntFilter<"ProfessorDisciplina"> | number
    disciplinaId?: IntFilter<"ProfessorDisciplina"> | number
    turmaId?: IntFilter<"ProfessorDisciplina"> | number
    anoLetivo?: IntFilter<"ProfessorDisciplina"> | number
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
  }, "professorId_disciplinaId_turmaId_anoLetivo">

  export type ProfessorDisciplinaOrderByWithAggregationInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    _count?: ProfessorDisciplinaCountOrderByAggregateInput
    _avg?: ProfessorDisciplinaAvgOrderByAggregateInput
    _max?: ProfessorDisciplinaMaxOrderByAggregateInput
    _min?: ProfessorDisciplinaMinOrderByAggregateInput
    _sum?: ProfessorDisciplinaSumOrderByAggregateInput
  }

  export type ProfessorDisciplinaScalarWhereWithAggregatesInput = {
    AND?: ProfessorDisciplinaScalarWhereWithAggregatesInput | ProfessorDisciplinaScalarWhereWithAggregatesInput[]
    OR?: ProfessorDisciplinaScalarWhereWithAggregatesInput[]
    NOT?: ProfessorDisciplinaScalarWhereWithAggregatesInput | ProfessorDisciplinaScalarWhereWithAggregatesInput[]
    professorId?: IntWithAggregatesFilter<"ProfessorDisciplina"> | number
    disciplinaId?: IntWithAggregatesFilter<"ProfessorDisciplina"> | number
    turmaId?: IntWithAggregatesFilter<"ProfessorDisciplina"> | number
    anoLetivo?: IntWithAggregatesFilter<"ProfessorDisciplina"> | number
  }

  export type PlanejamentoWhereInput = {
    AND?: PlanejamentoWhereInput | PlanejamentoWhereInput[]
    OR?: PlanejamentoWhereInput[]
    NOT?: PlanejamentoWhereInput | PlanejamentoWhereInput[]
    id?: IntFilter<"Planejamento"> | number
    disciplinaId?: IntFilter<"Planejamento"> | number
    turmaId?: IntFilter<"Planejamento"> | number
    professorId?: IntFilter<"Planejamento"> | number
    bimestre?: IntFilter<"Planejamento"> | number
    anoLetivo?: IntFilter<"Planejamento"> | number
    objetivos?: StringFilter<"Planejamento"> | string
    conteudos?: StringNullableListFilter<"Planejamento">
    metodologia?: StringFilter<"Planejamento"> | string
    recursos?: StringNullableListFilter<"Planejamento">
    avaliacao?: StringFilter<"Planejamento"> | string
    cronograma?: JsonFilter<"Planejamento">
    observacao?: StringNullableFilter<"Planejamento"> | string | null
    status?: EnumStatusPlanejamentoFilter<"Planejamento"> | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFilter<"Planejamento"> | Date | string
    dataPublicacao?: DateTimeNullableFilter<"Planejamento"> | Date | string | null
    ultimaAtualizacao?: DateTimeFilter<"Planejamento"> | Date | string
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    planosAula?: PlanoAulaListRelationFilter
  }

  export type PlanejamentoOrderByWithRelationInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
    objetivos?: SortOrder
    conteudos?: SortOrder
    metodologia?: SortOrder
    recursos?: SortOrder
    avaliacao?: SortOrder
    cronograma?: SortOrder
    observacao?: SortOrderInput | SortOrder
    status?: SortOrder
    dataCriacao?: SortOrder
    dataPublicacao?: SortOrderInput | SortOrder
    ultimaAtualizacao?: SortOrder
    disciplina?: DisciplinaOrderByWithRelationInput
    turma?: TurmaOrderByWithRelationInput
    professor?: UsuarioOrderByWithRelationInput
    planosAula?: PlanoAulaOrderByRelationAggregateInput
  }

  export type PlanejamentoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PlanejamentoWhereInput | PlanejamentoWhereInput[]
    OR?: PlanejamentoWhereInput[]
    NOT?: PlanejamentoWhereInput | PlanejamentoWhereInput[]
    disciplinaId?: IntFilter<"Planejamento"> | number
    turmaId?: IntFilter<"Planejamento"> | number
    professorId?: IntFilter<"Planejamento"> | number
    bimestre?: IntFilter<"Planejamento"> | number
    anoLetivo?: IntFilter<"Planejamento"> | number
    objetivos?: StringFilter<"Planejamento"> | string
    conteudos?: StringNullableListFilter<"Planejamento">
    metodologia?: StringFilter<"Planejamento"> | string
    recursos?: StringNullableListFilter<"Planejamento">
    avaliacao?: StringFilter<"Planejamento"> | string
    cronograma?: JsonFilter<"Planejamento">
    observacao?: StringNullableFilter<"Planejamento"> | string | null
    status?: EnumStatusPlanejamentoFilter<"Planejamento"> | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFilter<"Planejamento"> | Date | string
    dataPublicacao?: DateTimeNullableFilter<"Planejamento"> | Date | string | null
    ultimaAtualizacao?: DateTimeFilter<"Planejamento"> | Date | string
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    planosAula?: PlanoAulaListRelationFilter
  }, "id">

  export type PlanejamentoOrderByWithAggregationInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
    objetivos?: SortOrder
    conteudos?: SortOrder
    metodologia?: SortOrder
    recursos?: SortOrder
    avaliacao?: SortOrder
    cronograma?: SortOrder
    observacao?: SortOrderInput | SortOrder
    status?: SortOrder
    dataCriacao?: SortOrder
    dataPublicacao?: SortOrderInput | SortOrder
    ultimaAtualizacao?: SortOrder
    _count?: PlanejamentoCountOrderByAggregateInput
    _avg?: PlanejamentoAvgOrderByAggregateInput
    _max?: PlanejamentoMaxOrderByAggregateInput
    _min?: PlanejamentoMinOrderByAggregateInput
    _sum?: PlanejamentoSumOrderByAggregateInput
  }

  export type PlanejamentoScalarWhereWithAggregatesInput = {
    AND?: PlanejamentoScalarWhereWithAggregatesInput | PlanejamentoScalarWhereWithAggregatesInput[]
    OR?: PlanejamentoScalarWhereWithAggregatesInput[]
    NOT?: PlanejamentoScalarWhereWithAggregatesInput | PlanejamentoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Planejamento"> | number
    disciplinaId?: IntWithAggregatesFilter<"Planejamento"> | number
    turmaId?: IntWithAggregatesFilter<"Planejamento"> | number
    professorId?: IntWithAggregatesFilter<"Planejamento"> | number
    bimestre?: IntWithAggregatesFilter<"Planejamento"> | number
    anoLetivo?: IntWithAggregatesFilter<"Planejamento"> | number
    objetivos?: StringWithAggregatesFilter<"Planejamento"> | string
    conteudos?: StringNullableListFilter<"Planejamento">
    metodologia?: StringWithAggregatesFilter<"Planejamento"> | string
    recursos?: StringNullableListFilter<"Planejamento">
    avaliacao?: StringWithAggregatesFilter<"Planejamento"> | string
    cronograma?: JsonWithAggregatesFilter<"Planejamento">
    observacao?: StringNullableWithAggregatesFilter<"Planejamento"> | string | null
    status?: EnumStatusPlanejamentoWithAggregatesFilter<"Planejamento"> | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeWithAggregatesFilter<"Planejamento"> | Date | string
    dataPublicacao?: DateTimeNullableWithAggregatesFilter<"Planejamento"> | Date | string | null
    ultimaAtualizacao?: DateTimeWithAggregatesFilter<"Planejamento"> | Date | string
  }

  export type PlanoAulaWhereInput = {
    AND?: PlanoAulaWhereInput | PlanoAulaWhereInput[]
    OR?: PlanoAulaWhereInput[]
    NOT?: PlanoAulaWhereInput | PlanoAulaWhereInput[]
    id?: IntFilter<"PlanoAula"> | number
    planejamentoId?: IntFilter<"PlanoAula"> | number
    titulo?: StringFilter<"PlanoAula"> | string
    objetivo?: StringFilter<"PlanoAula"> | string
    duracao?: IntFilter<"PlanoAula"> | number
    materiais?: StringNullableListFilter<"PlanoAula">
    desenvolvimento?: StringFilter<"PlanoAula"> | string
    avaliacao?: StringFilter<"PlanoAula"> | string
    data?: DateTimeFilter<"PlanoAula"> | Date | string
    observacao?: StringNullableFilter<"PlanoAula"> | string | null
    professorId?: IntFilter<"PlanoAula"> | number
    planejamento?: XOR<PlanejamentoScalarRelationFilter, PlanejamentoWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type PlanoAulaOrderByWithRelationInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    titulo?: SortOrder
    objetivo?: SortOrder
    duracao?: SortOrder
    materiais?: SortOrder
    desenvolvimento?: SortOrder
    avaliacao?: SortOrder
    data?: SortOrder
    observacao?: SortOrderInput | SortOrder
    professorId?: SortOrder
    planejamento?: PlanejamentoOrderByWithRelationInput
    professor?: UsuarioOrderByWithRelationInput
  }

  export type PlanoAulaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PlanoAulaWhereInput | PlanoAulaWhereInput[]
    OR?: PlanoAulaWhereInput[]
    NOT?: PlanoAulaWhereInput | PlanoAulaWhereInput[]
    planejamentoId?: IntFilter<"PlanoAula"> | number
    titulo?: StringFilter<"PlanoAula"> | string
    objetivo?: StringFilter<"PlanoAula"> | string
    duracao?: IntFilter<"PlanoAula"> | number
    materiais?: StringNullableListFilter<"PlanoAula">
    desenvolvimento?: StringFilter<"PlanoAula"> | string
    avaliacao?: StringFilter<"PlanoAula"> | string
    data?: DateTimeFilter<"PlanoAula"> | Date | string
    observacao?: StringNullableFilter<"PlanoAula"> | string | null
    professorId?: IntFilter<"PlanoAula"> | number
    planejamento?: XOR<PlanejamentoScalarRelationFilter, PlanejamentoWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id">

  export type PlanoAulaOrderByWithAggregationInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    titulo?: SortOrder
    objetivo?: SortOrder
    duracao?: SortOrder
    materiais?: SortOrder
    desenvolvimento?: SortOrder
    avaliacao?: SortOrder
    data?: SortOrder
    observacao?: SortOrderInput | SortOrder
    professorId?: SortOrder
    _count?: PlanoAulaCountOrderByAggregateInput
    _avg?: PlanoAulaAvgOrderByAggregateInput
    _max?: PlanoAulaMaxOrderByAggregateInput
    _min?: PlanoAulaMinOrderByAggregateInput
    _sum?: PlanoAulaSumOrderByAggregateInput
  }

  export type PlanoAulaScalarWhereWithAggregatesInput = {
    AND?: PlanoAulaScalarWhereWithAggregatesInput | PlanoAulaScalarWhereWithAggregatesInput[]
    OR?: PlanoAulaScalarWhereWithAggregatesInput[]
    NOT?: PlanoAulaScalarWhereWithAggregatesInput | PlanoAulaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PlanoAula"> | number
    planejamentoId?: IntWithAggregatesFilter<"PlanoAula"> | number
    titulo?: StringWithAggregatesFilter<"PlanoAula"> | string
    objetivo?: StringWithAggregatesFilter<"PlanoAula"> | string
    duracao?: IntWithAggregatesFilter<"PlanoAula"> | number
    materiais?: StringNullableListFilter<"PlanoAula">
    desenvolvimento?: StringWithAggregatesFilter<"PlanoAula"> | string
    avaliacao?: StringWithAggregatesFilter<"PlanoAula"> | string
    data?: DateTimeWithAggregatesFilter<"PlanoAula"> | Date | string
    observacao?: StringNullableWithAggregatesFilter<"PlanoAula"> | string | null
    professorId?: IntWithAggregatesFilter<"PlanoAula"> | number
  }

  export type FaltaWhereInput = {
    AND?: FaltaWhereInput | FaltaWhereInput[]
    OR?: FaltaWhereInput[]
    NOT?: FaltaWhereInput | FaltaWhereInput[]
    id?: IntFilter<"Falta"> | number
    alunoId?: IntFilter<"Falta"> | number
    turmaId?: IntFilter<"Falta"> | number
    disciplinaId?: IntFilter<"Falta"> | number
    professorId?: IntFilter<"Falta"> | number
    data?: DateTimeFilter<"Falta"> | Date | string
    justificada?: BoolFilter<"Falta"> | boolean
    justificativa?: StringNullableFilter<"Falta"> | string | null
    observacao?: StringNullableFilter<"Falta"> | string | null
    status?: EnumStatusFaltaFilter<"Falta"> | $Enums.StatusFalta
    dataRegistro?: DateTimeFilter<"Falta"> | Date | string
    dataJustificativa?: DateTimeNullableFilter<"Falta"> | Date | string | null
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    usuarios?: UsuarioListRelationFilter
  }

  export type FaltaOrderByWithRelationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
    data?: SortOrder
    justificada?: SortOrder
    justificativa?: SortOrderInput | SortOrder
    observacao?: SortOrderInput | SortOrder
    status?: SortOrder
    dataRegistro?: SortOrder
    dataJustificativa?: SortOrderInput | SortOrder
    aluno?: AlunoOrderByWithRelationInput
    turma?: TurmaOrderByWithRelationInput
    disciplina?: DisciplinaOrderByWithRelationInput
    professor?: UsuarioOrderByWithRelationInput
    usuarios?: UsuarioOrderByRelationAggregateInput
  }

  export type FaltaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    alunoId_turmaId_disciplinaId_data?: FaltaAlunoIdTurmaIdDisciplinaIdDataCompoundUniqueInput
    AND?: FaltaWhereInput | FaltaWhereInput[]
    OR?: FaltaWhereInput[]
    NOT?: FaltaWhereInput | FaltaWhereInput[]
    alunoId?: IntFilter<"Falta"> | number
    turmaId?: IntFilter<"Falta"> | number
    disciplinaId?: IntFilter<"Falta"> | number
    professorId?: IntFilter<"Falta"> | number
    data?: DateTimeFilter<"Falta"> | Date | string
    justificada?: BoolFilter<"Falta"> | boolean
    justificativa?: StringNullableFilter<"Falta"> | string | null
    observacao?: StringNullableFilter<"Falta"> | string | null
    status?: EnumStatusFaltaFilter<"Falta"> | $Enums.StatusFalta
    dataRegistro?: DateTimeFilter<"Falta"> | Date | string
    dataJustificativa?: DateTimeNullableFilter<"Falta"> | Date | string | null
    aluno?: XOR<AlunoScalarRelationFilter, AlunoWhereInput>
    turma?: XOR<TurmaScalarRelationFilter, TurmaWhereInput>
    disciplina?: XOR<DisciplinaScalarRelationFilter, DisciplinaWhereInput>
    professor?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    usuarios?: UsuarioListRelationFilter
  }, "id" | "alunoId_turmaId_disciplinaId_data">

  export type FaltaOrderByWithAggregationInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
    data?: SortOrder
    justificada?: SortOrder
    justificativa?: SortOrderInput | SortOrder
    observacao?: SortOrderInput | SortOrder
    status?: SortOrder
    dataRegistro?: SortOrder
    dataJustificativa?: SortOrderInput | SortOrder
    _count?: FaltaCountOrderByAggregateInput
    _avg?: FaltaAvgOrderByAggregateInput
    _max?: FaltaMaxOrderByAggregateInput
    _min?: FaltaMinOrderByAggregateInput
    _sum?: FaltaSumOrderByAggregateInput
  }

  export type FaltaScalarWhereWithAggregatesInput = {
    AND?: FaltaScalarWhereWithAggregatesInput | FaltaScalarWhereWithAggregatesInput[]
    OR?: FaltaScalarWhereWithAggregatesInput[]
    NOT?: FaltaScalarWhereWithAggregatesInput | FaltaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Falta"> | number
    alunoId?: IntWithAggregatesFilter<"Falta"> | number
    turmaId?: IntWithAggregatesFilter<"Falta"> | number
    disciplinaId?: IntWithAggregatesFilter<"Falta"> | number
    professorId?: IntWithAggregatesFilter<"Falta"> | number
    data?: DateTimeWithAggregatesFilter<"Falta"> | Date | string
    justificada?: BoolWithAggregatesFilter<"Falta"> | boolean
    justificativa?: StringNullableWithAggregatesFilter<"Falta"> | string | null
    observacao?: StringNullableWithAggregatesFilter<"Falta"> | string | null
    status?: EnumStatusFaltaWithAggregatesFilter<"Falta"> | $Enums.StatusFalta
    dataRegistro?: DateTimeWithAggregatesFilter<"Falta"> | Date | string
    dataJustificativa?: DateTimeNullableWithAggregatesFilter<"Falta"> | Date | string | null
  }

  export type UsuarioCreateInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
  }

  export type UsuarioUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TurmaCreateInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaCreateManyInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
  }

  export type TurmaUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TurmaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlunoCreateInput = {
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaCreateNestedManyWithoutAlunoInput
    notas?: NotaCreateNestedManyWithoutAlunoInput
    faltas?: FaltaCreateNestedManyWithoutAlunoInput
  }

  export type AlunoUncheckedCreateInput = {
    id?: number
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutAlunoInput
    notas?: NotaUncheckedCreateNestedManyWithoutAlunoInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutAlunoInput
  }

  export type AlunoUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUpdateManyWithoutAlunoNestedInput
    notas?: NotaUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUpdateManyWithoutAlunoNestedInput
  }

  export type AlunoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUncheckedUpdateManyWithoutAlunoNestedInput
    notas?: NotaUncheckedUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutAlunoNestedInput
  }

  export type AlunoCreateManyInput = {
    id?: number
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
  }

  export type AlunoUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type AlunoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type MatriculaCreateInput = {
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    aluno: AlunoCreateNestedOneWithoutMatriculasInput
    turma: TurmaCreateNestedOneWithoutMatriculasInput
    usuarios?: UsuarioCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaUncheckedCreateInput = {
    id?: number
    alunoId: number
    turmaId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaUpdateInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    aluno?: AlunoUpdateOneRequiredWithoutMatriculasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutMatriculasNestedInput
    usuarios?: UsuarioUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    usuarios?: UsuarioUncheckedUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaCreateManyInput = {
    id?: number
    alunoId: number
    turmaId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
  }

  export type MatriculaUpdateManyMutationInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type MatriculaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotaCreateInput = {
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
    aluno: AlunoCreateNestedOneWithoutNotasInput
    turma: TurmaCreateNestedOneWithoutNotasInput
    professor: UsuarioCreateNestedOneWithoutNotasInput
  }

  export type NotaUncheckedCreateInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type NotaUpdateInput = {
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    aluno?: AlunoUpdateOneRequiredWithoutNotasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutNotasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutNotasNestedInput
  }

  export type NotaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NotaCreateManyInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type NotaUpdateManyMutationInput = {
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NotaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuncionarioCreateInput = {
    nome: string
    email: string
    telefone: string
    nif: string
    dataNascimento: Date | string
    cargo: string
    departamento: string
    salario: Decimal | DecimalJsLike | number | string
    dataAdmissao?: Date | string
    dataDemissao?: Date | string | null
    ativo?: boolean
    role: $Enums.RhRole
    formacao?: string | null
    especialidade?: string | null
    observacao?: string | null
  }

  export type FuncionarioUncheckedCreateInput = {
    id?: number
    nome: string
    email: string
    telefone: string
    nif: string
    dataNascimento: Date | string
    cargo: string
    departamento: string
    salario: Decimal | DecimalJsLike | number | string
    dataAdmissao?: Date | string
    dataDemissao?: Date | string | null
    ativo?: boolean
    role: $Enums.RhRole
    formacao?: string | null
    especialidade?: string | null
    observacao?: string | null
  }

  export type FuncionarioUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    nif?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    cargo?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    salario?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataDemissao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRhRoleFieldUpdateOperationsInput | $Enums.RhRole
    formacao?: NullableStringFieldUpdateOperationsInput | string | null
    especialidade?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuncionarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    nif?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    cargo?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    salario?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataDemissao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRhRoleFieldUpdateOperationsInput | $Enums.RhRole
    formacao?: NullableStringFieldUpdateOperationsInput | string | null
    especialidade?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuncionarioCreateManyInput = {
    id?: number
    nome: string
    email: string
    telefone: string
    nif: string
    dataNascimento: Date | string
    cargo: string
    departamento: string
    salario: Decimal | DecimalJsLike | number | string
    dataAdmissao?: Date | string
    dataDemissao?: Date | string | null
    ativo?: boolean
    role: $Enums.RhRole
    formacao?: string | null
    especialidade?: string | null
    observacao?: string | null
  }

  export type FuncionarioUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    nif?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    cargo?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    salario?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataDemissao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRhRoleFieldUpdateOperationsInput | $Enums.RhRole
    formacao?: NullableStringFieldUpdateOperationsInput | string | null
    especialidade?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuncionarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    nif?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    cargo?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    salario?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    dataAdmissao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataDemissao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    role?: EnumRhRoleFieldUpdateOperationsInput | $Enums.RhRole
    formacao?: NullableStringFieldUpdateOperationsInput | string | null
    especialidade?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type DisciplinaCreateInput = {
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaCreateNestedManyWithoutDisciplinaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaUncheckedCreateInput = {
    id?: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutDisciplinaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUpdateManyWithoutDisciplinaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUpdateManyWithoutDisciplinaNestedInput
  }

  export type DisciplinaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutDisciplinaNestedInput
  }

  export type DisciplinaCreateManyInput = {
    id?: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
  }

  export type DisciplinaUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DisciplinaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProfessorDisciplinaCreateInput = {
    anoLetivo: number
    professor: UsuarioCreateNestedOneWithoutProfessorDisciplinasInput
    disciplina: DisciplinaCreateNestedOneWithoutProfessoresInput
    turma: TurmaCreateNestedOneWithoutProfessorDisciplinasInput
  }

  export type ProfessorDisciplinaUncheckedCreateInput = {
    professorId: number
    disciplinaId: number
    turmaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaUpdateInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    professor?: UsuarioUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutProfessoresNestedInput
    turma?: TurmaUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
  }

  export type ProfessorDisciplinaUncheckedUpdateInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type ProfessorDisciplinaCreateManyInput = {
    professorId: number
    disciplinaId: number
    turmaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaUpdateManyMutationInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type ProfessorDisciplinaUncheckedUpdateManyInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type PlanejamentoCreateInput = {
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    disciplina: DisciplinaCreateNestedOneWithoutPlanejamentosInput
    turma: TurmaCreateNestedOneWithoutPlanejamentosInput
    professor: UsuarioCreateNestedOneWithoutPlanejamentosInput
    planosAula?: PlanoAulaCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoUncheckedCreateInput = {
    id?: number
    disciplinaId: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoUpdateInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    disciplina?: DisciplinaUpdateOneRequiredWithoutPlanejamentosNestedInput
    turma?: TurmaUpdateOneRequiredWithoutPlanejamentosNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutPlanejamentosNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoCreateManyInput = {
    id?: number
    disciplinaId: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
  }

  export type PlanejamentoUpdateManyMutationInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanejamentoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanoAulaCreateInput = {
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    planejamento: PlanejamentoCreateNestedOneWithoutPlanosAulaInput
    professor: UsuarioCreateNestedOneWithoutPlanosAulaInput
  }

  export type PlanoAulaUncheckedCreateInput = {
    id?: number
    planejamentoId: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    professorId: number
  }

  export type PlanoAulaUpdateInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    planejamento?: PlanejamentoUpdateOneRequiredWithoutPlanosAulaNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutPlanosAulaNestedInput
  }

  export type PlanoAulaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    planejamentoId?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    professorId?: IntFieldUpdateOperationsInput | number
  }

  export type PlanoAulaCreateManyInput = {
    id?: number
    planejamentoId: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    professorId: number
  }

  export type PlanoAulaUpdateManyMutationInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PlanoAulaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    planejamentoId?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    professorId?: IntFieldUpdateOperationsInput | number
  }

  export type FaltaCreateInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    aluno: AlunoCreateNestedOneWithoutFaltasInput
    turma: TurmaCreateNestedOneWithoutFaltasInput
    disciplina: DisciplinaCreateNestedOneWithoutFaltasInput
    professor: UsuarioCreateNestedOneWithoutFaltasProfessorInput
    usuarios?: UsuarioCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUncheckedCreateInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUpdateInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    aluno?: AlunoUpdateOneRequiredWithoutFaltasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutFaltasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutFaltasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput
    usuarios?: UsuarioUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaCreateManyInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type FaltaUpdateManyMutationInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FaltaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type TurmaNullableScalarRelationFilter = {
    is?: TurmaWhereInput | null
    isNot?: TurmaWhereInput | null
  }

  export type MatriculaListRelationFilter = {
    every?: MatriculaWhereInput
    some?: MatriculaWhereInput
    none?: MatriculaWhereInput
  }

  export type NotaListRelationFilter = {
    every?: NotaWhereInput
    some?: NotaWhereInput
    none?: NotaWhereInput
  }

  export type FaltaListRelationFilter = {
    every?: FaltaWhereInput
    some?: FaltaWhereInput
    none?: FaltaWhereInput
  }

  export type PlanoAulaListRelationFilter = {
    every?: PlanoAulaWhereInput
    some?: PlanoAulaWhereInput
    none?: PlanoAulaWhereInput
  }

  export type PlanejamentoListRelationFilter = {
    every?: PlanejamentoWhereInput
    some?: PlanejamentoWhereInput
    none?: PlanejamentoWhereInput
  }

  export type ProfessorDisciplinaListRelationFilter = {
    every?: ProfessorDisciplinaWhereInput
    some?: ProfessorDisciplinaWhereInput
    none?: ProfessorDisciplinaWhereInput
  }

  export type TurmaListRelationFilter = {
    every?: TurmaWhereInput
    some?: TurmaWhereInput
    none?: TurmaWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type MatriculaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NotaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FaltaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlanoAulaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlanejamentoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProfessorDisciplinaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TurmaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    senha?: SortOrder
    role?: SortOrder
    ativo?: SortOrder
    dataCadastro?: SortOrder
    avatar?: SortOrder
    turmaId?: SortOrder
  }

  export type UsuarioAvgOrderByAggregateInput = {
    id?: SortOrder
    turmaId?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    senha?: SortOrder
    role?: SortOrder
    ativo?: SortOrder
    dataCadastro?: SortOrder
    avatar?: SortOrder
    turmaId?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    senha?: SortOrder
    role?: SortOrder
    ativo?: SortOrder
    dataCadastro?: SortOrder
    avatar?: SortOrder
    turmaId?: SortOrder
  }

  export type UsuarioSumOrderByAggregateInput = {
    id?: SortOrder
    turmaId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumTurnoFilter<$PrismaModel = never> = {
    equals?: $Enums.Turno | EnumTurnoFieldRefInput<$PrismaModel>
    in?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    notIn?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    not?: NestedEnumTurnoFilter<$PrismaModel> | $Enums.Turno
  }

  export type UsuarioScalarRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type UsuarioListRelationFilter = {
    every?: UsuarioWhereInput
    some?: UsuarioWhereInput
    none?: UsuarioWhereInput
  }

  export type UsuarioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TurmaCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    ano?: SortOrder
    turno?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type TurmaAvgOrderByAggregateInput = {
    id?: SortOrder
    ano?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
  }

  export type TurmaMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    ano?: SortOrder
    turno?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type TurmaMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    ano?: SortOrder
    turno?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type TurmaSumOrderByAggregateInput = {
    id?: SortOrder
    ano?: SortOrder
    professorId?: SortOrder
    capacidade?: SortOrder
  }

  export type EnumTurnoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Turno | EnumTurnoFieldRefInput<$PrismaModel>
    in?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    notIn?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    not?: NestedEnumTurnoWithAggregatesFilter<$PrismaModel> | $Enums.Turno
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTurnoFilter<$PrismaModel>
    _max?: NestedEnumTurnoFilter<$PrismaModel>
  }

  export type EnumGeneroFilter<$PrismaModel = never> = {
    equals?: $Enums.Genero | EnumGeneroFieldRefInput<$PrismaModel>
    in?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    notIn?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    not?: NestedEnumGeneroFilter<$PrismaModel> | $Enums.Genero
  }

  export type EnumStatusInscricaoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusInscricao | EnumStatusInscricaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusInscricaoFilter<$PrismaModel> | $Enums.StatusInscricao
  }

  export type AlunoCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    dataNascimento?: SortOrder
    genero?: SortOrder
    nif?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    nomePai?: SortOrder
    nomeMae?: SortOrder
    telefoneResponsavel?: SortOrder
    responsavel?: SortOrder
    contatoResponsavel?: SortOrder
    dataInscricao?: SortOrder
    numeroInscricao?: SortOrder
    statusInscricao?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type AlunoAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AlunoMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    dataNascimento?: SortOrder
    genero?: SortOrder
    nif?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    nomePai?: SortOrder
    nomeMae?: SortOrder
    telefoneResponsavel?: SortOrder
    responsavel?: SortOrder
    contatoResponsavel?: SortOrder
    dataInscricao?: SortOrder
    numeroInscricao?: SortOrder
    statusInscricao?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type AlunoMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    dataNascimento?: SortOrder
    genero?: SortOrder
    nif?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    nomePai?: SortOrder
    nomeMae?: SortOrder
    telefoneResponsavel?: SortOrder
    responsavel?: SortOrder
    contatoResponsavel?: SortOrder
    dataInscricao?: SortOrder
    numeroInscricao?: SortOrder
    statusInscricao?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type AlunoSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EnumGeneroWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Genero | EnumGeneroFieldRefInput<$PrismaModel>
    in?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    notIn?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    not?: NestedEnumGeneroWithAggregatesFilter<$PrismaModel> | $Enums.Genero
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGeneroFilter<$PrismaModel>
    _max?: NestedEnumGeneroFilter<$PrismaModel>
  }

  export type EnumStatusInscricaoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusInscricao | EnumStatusInscricaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusInscricaoWithAggregatesFilter<$PrismaModel> | $Enums.StatusInscricao
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusInscricaoFilter<$PrismaModel>
    _max?: NestedEnumStatusInscricaoFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumStatusMatriculaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMatricula | EnumStatusMatriculaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMatriculaFilter<$PrismaModel> | $Enums.StatusMatricula
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type AlunoScalarRelationFilter = {
    is?: AlunoWhereInput
    isNot?: AlunoWhereInput
  }

  export type TurmaScalarRelationFilter = {
    is?: TurmaWhereInput
    isNot?: TurmaWhereInput
  }

  export type MatriculaCountOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    dataMatricula?: SortOrder
    dataRenovacao?: SortOrder
    statusMatricula?: SortOrder
    numeroMatricula?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrder
    formaPagamento?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type MatriculaAvgOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrder
  }

  export type MatriculaMaxOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    dataMatricula?: SortOrder
    dataRenovacao?: SortOrder
    statusMatricula?: SortOrder
    numeroMatricula?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrder
    formaPagamento?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type MatriculaMinOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    dataMatricula?: SortOrder
    dataRenovacao?: SortOrder
    statusMatricula?: SortOrder
    numeroMatricula?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrder
    formaPagamento?: SortOrder
    observacao?: SortOrder
    ativo?: SortOrder
  }

  export type MatriculaSumOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
    valorMensalidade?: SortOrder
    desconto?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumStatusMatriculaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMatricula | EnumStatusMatriculaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMatriculaWithAggregatesFilter<$PrismaModel> | $Enums.StatusMatricula
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusMatriculaFilter<$PrismaModel>
    _max?: NestedEnumStatusMatriculaFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NotaAlunoIdTurmaIdDisciplinaBimestreCompoundUniqueInput = {
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
  }

  export type NotaCountOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplina?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrder
    dataLancamento?: SortOrder
    professorId?: SortOrder
    observacao?: SortOrder
  }

  export type NotaAvgOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrder
    professorId?: SortOrder
  }

  export type NotaMaxOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplina?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrder
    dataLancamento?: SortOrder
    professorId?: SortOrder
    observacao?: SortOrder
  }

  export type NotaMinOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplina?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrder
    dataLancamento?: SortOrder
    professorId?: SortOrder
    observacao?: SortOrder
  }

  export type NotaSumOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    bimestre?: SortOrder
    valor?: SortOrder
    peso?: SortOrder
    professorId?: SortOrder
  }

  export type EnumRhRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.RhRole | EnumRhRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRhRoleFilter<$PrismaModel> | $Enums.RhRole
  }

  export type FuncionarioCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    nif?: SortOrder
    dataNascimento?: SortOrder
    cargo?: SortOrder
    departamento?: SortOrder
    salario?: SortOrder
    dataAdmissao?: SortOrder
    dataDemissao?: SortOrder
    ativo?: SortOrder
    role?: SortOrder
    formacao?: SortOrder
    especialidade?: SortOrder
    observacao?: SortOrder
  }

  export type FuncionarioAvgOrderByAggregateInput = {
    id?: SortOrder
    salario?: SortOrder
  }

  export type FuncionarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    nif?: SortOrder
    dataNascimento?: SortOrder
    cargo?: SortOrder
    departamento?: SortOrder
    salario?: SortOrder
    dataAdmissao?: SortOrder
    dataDemissao?: SortOrder
    ativo?: SortOrder
    role?: SortOrder
    formacao?: SortOrder
    especialidade?: SortOrder
    observacao?: SortOrder
  }

  export type FuncionarioMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    nif?: SortOrder
    dataNascimento?: SortOrder
    cargo?: SortOrder
    departamento?: SortOrder
    salario?: SortOrder
    dataAdmissao?: SortOrder
    dataDemissao?: SortOrder
    ativo?: SortOrder
    role?: SortOrder
    formacao?: SortOrder
    especialidade?: SortOrder
    observacao?: SortOrder
  }

  export type FuncionarioSumOrderByAggregateInput = {
    id?: SortOrder
    salario?: SortOrder
  }

  export type EnumRhRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RhRole | EnumRhRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRhRoleWithAggregatesFilter<$PrismaModel> | $Enums.RhRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRhRoleFilter<$PrismaModel>
    _max?: NestedEnumRhRoleFilter<$PrismaModel>
  }

  export type DisciplinaCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    descricao?: SortOrder
    cargaHoraria?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type DisciplinaAvgOrderByAggregateInput = {
    id?: SortOrder
    cargaHoraria?: SortOrder
  }

  export type DisciplinaMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    descricao?: SortOrder
    cargaHoraria?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type DisciplinaMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    descricao?: SortOrder
    cargaHoraria?: SortOrder
    ativo?: SortOrder
    dataCriacao?: SortOrder
  }

  export type DisciplinaSumOrderByAggregateInput = {
    id?: SortOrder
    cargaHoraria?: SortOrder
  }

  export type DisciplinaScalarRelationFilter = {
    is?: DisciplinaWhereInput
    isNot?: DisciplinaWhereInput
  }

  export type ProfessorDisciplinaProfessorIdDisciplinaIdTurmaIdAnoLetivoCompoundUniqueInput = {
    professorId: number
    disciplinaId: number
    turmaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaCountOrderByAggregateInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
  }

  export type ProfessorDisciplinaAvgOrderByAggregateInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
  }

  export type ProfessorDisciplinaMaxOrderByAggregateInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
  }

  export type ProfessorDisciplinaMinOrderByAggregateInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
  }

  export type ProfessorDisciplinaSumOrderByAggregateInput = {
    professorId?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    anoLetivo?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumStatusPlanejamentoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPlanejamento | EnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusPlanejamentoFilter<$PrismaModel> | $Enums.StatusPlanejamento
  }

  export type PlanejamentoCountOrderByAggregateInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
    objetivos?: SortOrder
    conteudos?: SortOrder
    metodologia?: SortOrder
    recursos?: SortOrder
    avaliacao?: SortOrder
    cronograma?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataCriacao?: SortOrder
    dataPublicacao?: SortOrder
    ultimaAtualizacao?: SortOrder
  }

  export type PlanejamentoAvgOrderByAggregateInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
  }

  export type PlanejamentoMaxOrderByAggregateInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
    objetivos?: SortOrder
    metodologia?: SortOrder
    avaliacao?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataCriacao?: SortOrder
    dataPublicacao?: SortOrder
    ultimaAtualizacao?: SortOrder
  }

  export type PlanejamentoMinOrderByAggregateInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
    objetivos?: SortOrder
    metodologia?: SortOrder
    avaliacao?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataCriacao?: SortOrder
    dataPublicacao?: SortOrder
    ultimaAtualizacao?: SortOrder
  }

  export type PlanejamentoSumOrderByAggregateInput = {
    id?: SortOrder
    disciplinaId?: SortOrder
    turmaId?: SortOrder
    professorId?: SortOrder
    bimestre?: SortOrder
    anoLetivo?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumStatusPlanejamentoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPlanejamento | EnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusPlanejamentoWithAggregatesFilter<$PrismaModel> | $Enums.StatusPlanejamento
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusPlanejamentoFilter<$PrismaModel>
    _max?: NestedEnumStatusPlanejamentoFilter<$PrismaModel>
  }

  export type PlanejamentoScalarRelationFilter = {
    is?: PlanejamentoWhereInput
    isNot?: PlanejamentoWhereInput
  }

  export type PlanoAulaCountOrderByAggregateInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    titulo?: SortOrder
    objetivo?: SortOrder
    duracao?: SortOrder
    materiais?: SortOrder
    desenvolvimento?: SortOrder
    avaliacao?: SortOrder
    data?: SortOrder
    observacao?: SortOrder
    professorId?: SortOrder
  }

  export type PlanoAulaAvgOrderByAggregateInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    duracao?: SortOrder
    professorId?: SortOrder
  }

  export type PlanoAulaMaxOrderByAggregateInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    titulo?: SortOrder
    objetivo?: SortOrder
    duracao?: SortOrder
    desenvolvimento?: SortOrder
    avaliacao?: SortOrder
    data?: SortOrder
    observacao?: SortOrder
    professorId?: SortOrder
  }

  export type PlanoAulaMinOrderByAggregateInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    titulo?: SortOrder
    objetivo?: SortOrder
    duracao?: SortOrder
    desenvolvimento?: SortOrder
    avaliacao?: SortOrder
    data?: SortOrder
    observacao?: SortOrder
    professorId?: SortOrder
  }

  export type PlanoAulaSumOrderByAggregateInput = {
    id?: SortOrder
    planejamentoId?: SortOrder
    duracao?: SortOrder
    professorId?: SortOrder
  }

  export type EnumStatusFaltaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFalta | EnumStatusFaltaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFaltaFilter<$PrismaModel> | $Enums.StatusFalta
  }

  export type FaltaAlunoIdTurmaIdDisciplinaIdDataCompoundUniqueInput = {
    alunoId: number
    turmaId: number
    disciplinaId: number
    data: Date | string
  }

  export type FaltaCountOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
    data?: SortOrder
    justificada?: SortOrder
    justificativa?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataRegistro?: SortOrder
    dataJustificativa?: SortOrder
  }

  export type FaltaAvgOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
  }

  export type FaltaMaxOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
    data?: SortOrder
    justificada?: SortOrder
    justificativa?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataRegistro?: SortOrder
    dataJustificativa?: SortOrder
  }

  export type FaltaMinOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
    data?: SortOrder
    justificada?: SortOrder
    justificativa?: SortOrder
    observacao?: SortOrder
    status?: SortOrder
    dataRegistro?: SortOrder
    dataJustificativa?: SortOrder
  }

  export type FaltaSumOrderByAggregateInput = {
    id?: SortOrder
    alunoId?: SortOrder
    turmaId?: SortOrder
    disciplinaId?: SortOrder
    professorId?: SortOrder
  }

  export type EnumStatusFaltaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFalta | EnumStatusFaltaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFaltaWithAggregatesFilter<$PrismaModel> | $Enums.StatusFalta
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFaltaFilter<$PrismaModel>
    _max?: NestedEnumStatusFaltaFilter<$PrismaModel>
  }

  export type TurmaCreateNestedOneWithoutAlunosInput = {
    create?: XOR<TurmaCreateWithoutAlunosInput, TurmaUncheckedCreateWithoutAlunosInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutAlunosInput
    connect?: TurmaWhereUniqueInput
  }

  export type MatriculaCreateNestedManyWithoutUsuariosInput = {
    create?: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput> | MatriculaCreateWithoutUsuariosInput[] | MatriculaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutUsuariosInput | MatriculaCreateOrConnectWithoutUsuariosInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaCreateNestedManyWithoutProfessorInput = {
    create?: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput> | NotaCreateWithoutProfessorInput[] | NotaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutProfessorInput | NotaCreateOrConnectWithoutProfessorInput[]
    createMany?: NotaCreateManyProfessorInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaCreateNestedManyWithoutUsuariosInput = {
    create?: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput> | FaltaCreateWithoutUsuariosInput[] | FaltaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutUsuariosInput | FaltaCreateOrConnectWithoutUsuariosInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type FaltaCreateNestedManyWithoutProfessorInput = {
    create?: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput> | FaltaCreateWithoutProfessorInput[] | FaltaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutProfessorInput | FaltaCreateOrConnectWithoutProfessorInput[]
    createMany?: FaltaCreateManyProfessorInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type PlanoAulaCreateNestedManyWithoutProfessorInput = {
    create?: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput> | PlanoAulaCreateWithoutProfessorInput[] | PlanoAulaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutProfessorInput | PlanoAulaCreateOrConnectWithoutProfessorInput[]
    createMany?: PlanoAulaCreateManyProfessorInputEnvelope
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
  }

  export type PlanejamentoCreateNestedManyWithoutProfessorInput = {
    create?: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput> | PlanejamentoCreateWithoutProfessorInput[] | PlanejamentoUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutProfessorInput | PlanejamentoCreateOrConnectWithoutProfessorInput[]
    createMany?: PlanejamentoCreateManyProfessorInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type ProfessorDisciplinaCreateNestedManyWithoutProfessorInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput> | ProfessorDisciplinaCreateWithoutProfessorInput[] | ProfessorDisciplinaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutProfessorInput | ProfessorDisciplinaCreateOrConnectWithoutProfessorInput[]
    createMany?: ProfessorDisciplinaCreateManyProfessorInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type TurmaCreateNestedManyWithoutProfessorInput = {
    create?: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput> | TurmaCreateWithoutProfessorInput[] | TurmaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorInput | TurmaCreateOrConnectWithoutProfessorInput[]
    createMany?: TurmaCreateManyProfessorInputEnvelope
    connect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
  }

  export type MatriculaUncheckedCreateNestedManyWithoutUsuariosInput = {
    create?: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput> | MatriculaCreateWithoutUsuariosInput[] | MatriculaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutUsuariosInput | MatriculaCreateOrConnectWithoutUsuariosInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput> | NotaCreateWithoutProfessorInput[] | NotaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutProfessorInput | NotaCreateOrConnectWithoutProfessorInput[]
    createMany?: NotaCreateManyProfessorInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaUncheckedCreateNestedManyWithoutUsuariosInput = {
    create?: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput> | FaltaCreateWithoutUsuariosInput[] | FaltaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutUsuariosInput | FaltaCreateOrConnectWithoutUsuariosInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type FaltaUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput> | FaltaCreateWithoutProfessorInput[] | FaltaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutProfessorInput | FaltaCreateOrConnectWithoutProfessorInput[]
    createMany?: FaltaCreateManyProfessorInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput> | PlanoAulaCreateWithoutProfessorInput[] | PlanoAulaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutProfessorInput | PlanoAulaCreateOrConnectWithoutProfessorInput[]
    createMany?: PlanoAulaCreateManyProfessorInputEnvelope
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
  }

  export type PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput> | PlanejamentoCreateWithoutProfessorInput[] | PlanejamentoUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutProfessorInput | PlanejamentoCreateOrConnectWithoutProfessorInput[]
    createMany?: PlanejamentoCreateManyProfessorInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput> | ProfessorDisciplinaCreateWithoutProfessorInput[] | ProfessorDisciplinaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutProfessorInput | ProfessorDisciplinaCreateOrConnectWithoutProfessorInput[]
    createMany?: ProfessorDisciplinaCreateManyProfessorInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type TurmaUncheckedCreateNestedManyWithoutProfessorInput = {
    create?: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput> | TurmaCreateWithoutProfessorInput[] | TurmaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorInput | TurmaCreateOrConnectWithoutProfessorInput[]
    createMany?: TurmaCreateManyProfessorInputEnvelope
    connect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type TurmaUpdateOneWithoutAlunosNestedInput = {
    create?: XOR<TurmaCreateWithoutAlunosInput, TurmaUncheckedCreateWithoutAlunosInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutAlunosInput
    upsert?: TurmaUpsertWithoutAlunosInput
    disconnect?: TurmaWhereInput | boolean
    delete?: TurmaWhereInput | boolean
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutAlunosInput, TurmaUpdateWithoutAlunosInput>, TurmaUncheckedUpdateWithoutAlunosInput>
  }

  export type MatriculaUpdateManyWithoutUsuariosNestedInput = {
    create?: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput> | MatriculaCreateWithoutUsuariosInput[] | MatriculaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutUsuariosInput | MatriculaCreateOrConnectWithoutUsuariosInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutUsuariosInput | MatriculaUpsertWithWhereUniqueWithoutUsuariosInput[]
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutUsuariosInput | MatriculaUpdateWithWhereUniqueWithoutUsuariosInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutUsuariosInput | MatriculaUpdateManyWithWhereWithoutUsuariosInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput> | NotaCreateWithoutProfessorInput[] | NotaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutProfessorInput | NotaCreateOrConnectWithoutProfessorInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutProfessorInput | NotaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: NotaCreateManyProfessorInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutProfessorInput | NotaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutProfessorInput | NotaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUpdateManyWithoutUsuariosNestedInput = {
    create?: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput> | FaltaCreateWithoutUsuariosInput[] | FaltaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutUsuariosInput | FaltaCreateOrConnectWithoutUsuariosInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutUsuariosInput | FaltaUpsertWithWhereUniqueWithoutUsuariosInput[]
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutUsuariosInput | FaltaUpdateWithWhereUniqueWithoutUsuariosInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutUsuariosInput | FaltaUpdateManyWithWhereWithoutUsuariosInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type FaltaUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput> | FaltaCreateWithoutProfessorInput[] | FaltaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutProfessorInput | FaltaCreateOrConnectWithoutProfessorInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutProfessorInput | FaltaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: FaltaCreateManyProfessorInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutProfessorInput | FaltaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutProfessorInput | FaltaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type PlanoAulaUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput> | PlanoAulaCreateWithoutProfessorInput[] | PlanoAulaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutProfessorInput | PlanoAulaCreateOrConnectWithoutProfessorInput[]
    upsert?: PlanoAulaUpsertWithWhereUniqueWithoutProfessorInput | PlanoAulaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: PlanoAulaCreateManyProfessorInputEnvelope
    set?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    disconnect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    delete?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    update?: PlanoAulaUpdateWithWhereUniqueWithoutProfessorInput | PlanoAulaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: PlanoAulaUpdateManyWithWhereWithoutProfessorInput | PlanoAulaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
  }

  export type PlanejamentoUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput> | PlanejamentoCreateWithoutProfessorInput[] | PlanejamentoUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutProfessorInput | PlanejamentoCreateOrConnectWithoutProfessorInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutProfessorInput | PlanejamentoUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: PlanejamentoCreateManyProfessorInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutProfessorInput | PlanejamentoUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutProfessorInput | PlanejamentoUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput> | ProfessorDisciplinaCreateWithoutProfessorInput[] | ProfessorDisciplinaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutProfessorInput | ProfessorDisciplinaCreateOrConnectWithoutProfessorInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutProfessorInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: ProfessorDisciplinaCreateManyProfessorInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutProfessorInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutProfessorInput | ProfessorDisciplinaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type TurmaUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput> | TurmaCreateWithoutProfessorInput[] | TurmaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorInput | TurmaCreateOrConnectWithoutProfessorInput[]
    upsert?: TurmaUpsertWithWhereUniqueWithoutProfessorInput | TurmaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: TurmaCreateManyProfessorInputEnvelope
    set?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    disconnect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    delete?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    connect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    update?: TurmaUpdateWithWhereUniqueWithoutProfessorInput | TurmaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: TurmaUpdateManyWithWhereWithoutProfessorInput | TurmaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: TurmaScalarWhereInput | TurmaScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput = {
    create?: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput> | MatriculaCreateWithoutUsuariosInput[] | MatriculaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutUsuariosInput | MatriculaCreateOrConnectWithoutUsuariosInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutUsuariosInput | MatriculaUpsertWithWhereUniqueWithoutUsuariosInput[]
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutUsuariosInput | MatriculaUpdateWithWhereUniqueWithoutUsuariosInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutUsuariosInput | MatriculaUpdateManyWithWhereWithoutUsuariosInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput> | NotaCreateWithoutProfessorInput[] | NotaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutProfessorInput | NotaCreateOrConnectWithoutProfessorInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutProfessorInput | NotaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: NotaCreateManyProfessorInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutProfessorInput | NotaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutProfessorInput | NotaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUncheckedUpdateManyWithoutUsuariosNestedInput = {
    create?: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput> | FaltaCreateWithoutUsuariosInput[] | FaltaUncheckedCreateWithoutUsuariosInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutUsuariosInput | FaltaCreateOrConnectWithoutUsuariosInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutUsuariosInput | FaltaUpsertWithWhereUniqueWithoutUsuariosInput[]
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutUsuariosInput | FaltaUpdateWithWhereUniqueWithoutUsuariosInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutUsuariosInput | FaltaUpdateManyWithWhereWithoutUsuariosInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type FaltaUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput> | FaltaCreateWithoutProfessorInput[] | FaltaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutProfessorInput | FaltaCreateOrConnectWithoutProfessorInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutProfessorInput | FaltaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: FaltaCreateManyProfessorInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutProfessorInput | FaltaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutProfessorInput | FaltaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput> | PlanoAulaCreateWithoutProfessorInput[] | PlanoAulaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutProfessorInput | PlanoAulaCreateOrConnectWithoutProfessorInput[]
    upsert?: PlanoAulaUpsertWithWhereUniqueWithoutProfessorInput | PlanoAulaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: PlanoAulaCreateManyProfessorInputEnvelope
    set?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    disconnect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    delete?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    update?: PlanoAulaUpdateWithWhereUniqueWithoutProfessorInput | PlanoAulaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: PlanoAulaUpdateManyWithWhereWithoutProfessorInput | PlanoAulaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
  }

  export type PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput> | PlanejamentoCreateWithoutProfessorInput[] | PlanejamentoUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutProfessorInput | PlanejamentoCreateOrConnectWithoutProfessorInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutProfessorInput | PlanejamentoUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: PlanejamentoCreateManyProfessorInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutProfessorInput | PlanejamentoUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutProfessorInput | PlanejamentoUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput> | ProfessorDisciplinaCreateWithoutProfessorInput[] | ProfessorDisciplinaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutProfessorInput | ProfessorDisciplinaCreateOrConnectWithoutProfessorInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutProfessorInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: ProfessorDisciplinaCreateManyProfessorInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutProfessorInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutProfessorInput | ProfessorDisciplinaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type TurmaUncheckedUpdateManyWithoutProfessorNestedInput = {
    create?: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput> | TurmaCreateWithoutProfessorInput[] | TurmaUncheckedCreateWithoutProfessorInput[]
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorInput | TurmaCreateOrConnectWithoutProfessorInput[]
    upsert?: TurmaUpsertWithWhereUniqueWithoutProfessorInput | TurmaUpsertWithWhereUniqueWithoutProfessorInput[]
    createMany?: TurmaCreateManyProfessorInputEnvelope
    set?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    disconnect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    delete?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    connect?: TurmaWhereUniqueInput | TurmaWhereUniqueInput[]
    update?: TurmaUpdateWithWhereUniqueWithoutProfessorInput | TurmaUpdateWithWhereUniqueWithoutProfessorInput[]
    updateMany?: TurmaUpdateManyWithWhereWithoutProfessorInput | TurmaUpdateManyWithWhereWithoutProfessorInput[]
    deleteMany?: TurmaScalarWhereInput | TurmaScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutTurmasInput = {
    create?: XOR<UsuarioCreateWithoutTurmasInput, UsuarioUncheckedCreateWithoutTurmasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type UsuarioCreateNestedManyWithoutTurmaInput = {
    create?: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput> | UsuarioCreateWithoutTurmaInput[] | UsuarioUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmaInput | UsuarioCreateOrConnectWithoutTurmaInput[]
    createMany?: UsuarioCreateManyTurmaInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type MatriculaCreateNestedManyWithoutTurmaInput = {
    create?: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput> | MatriculaCreateWithoutTurmaInput[] | MatriculaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutTurmaInput | MatriculaCreateOrConnectWithoutTurmaInput[]
    createMany?: MatriculaCreateManyTurmaInputEnvelope
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaCreateNestedManyWithoutTurmaInput = {
    create?: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput> | NotaCreateWithoutTurmaInput[] | NotaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutTurmaInput | NotaCreateOrConnectWithoutTurmaInput[]
    createMany?: NotaCreateManyTurmaInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaCreateNestedManyWithoutTurmaInput = {
    create?: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput> | FaltaCreateWithoutTurmaInput[] | FaltaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutTurmaInput | FaltaCreateOrConnectWithoutTurmaInput[]
    createMany?: FaltaCreateManyTurmaInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type ProfessorDisciplinaCreateNestedManyWithoutTurmaInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput> | ProfessorDisciplinaCreateWithoutTurmaInput[] | ProfessorDisciplinaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutTurmaInput | ProfessorDisciplinaCreateOrConnectWithoutTurmaInput[]
    createMany?: ProfessorDisciplinaCreateManyTurmaInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type PlanejamentoCreateNestedManyWithoutTurmaInput = {
    create?: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput> | PlanejamentoCreateWithoutTurmaInput[] | PlanejamentoUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutTurmaInput | PlanejamentoCreateOrConnectWithoutTurmaInput[]
    createMany?: PlanejamentoCreateManyTurmaInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput> | UsuarioCreateWithoutTurmaInput[] | UsuarioUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmaInput | UsuarioCreateOrConnectWithoutTurmaInput[]
    createMany?: UsuarioCreateManyTurmaInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type MatriculaUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput> | MatriculaCreateWithoutTurmaInput[] | MatriculaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutTurmaInput | MatriculaCreateOrConnectWithoutTurmaInput[]
    createMany?: MatriculaCreateManyTurmaInputEnvelope
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput> | NotaCreateWithoutTurmaInput[] | NotaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutTurmaInput | NotaCreateOrConnectWithoutTurmaInput[]
    createMany?: NotaCreateManyTurmaInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput> | FaltaCreateWithoutTurmaInput[] | FaltaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutTurmaInput | FaltaCreateOrConnectWithoutTurmaInput[]
    createMany?: FaltaCreateManyTurmaInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput> | ProfessorDisciplinaCreateWithoutTurmaInput[] | ProfessorDisciplinaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutTurmaInput | ProfessorDisciplinaCreateOrConnectWithoutTurmaInput[]
    createMany?: ProfessorDisciplinaCreateManyTurmaInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput = {
    create?: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput> | PlanejamentoCreateWithoutTurmaInput[] | PlanejamentoUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutTurmaInput | PlanejamentoCreateOrConnectWithoutTurmaInput[]
    createMany?: PlanejamentoCreateManyTurmaInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type EnumTurnoFieldUpdateOperationsInput = {
    set?: $Enums.Turno
  }

  export type UsuarioUpdateOneRequiredWithoutTurmasNestedInput = {
    create?: XOR<UsuarioCreateWithoutTurmasInput, UsuarioUncheckedCreateWithoutTurmasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmasInput
    upsert?: UsuarioUpsertWithoutTurmasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutTurmasInput, UsuarioUpdateWithoutTurmasInput>, UsuarioUncheckedUpdateWithoutTurmasInput>
  }

  export type UsuarioUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput> | UsuarioCreateWithoutTurmaInput[] | UsuarioUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmaInput | UsuarioCreateOrConnectWithoutTurmaInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutTurmaInput | UsuarioUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: UsuarioCreateManyTurmaInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutTurmaInput | UsuarioUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutTurmaInput | UsuarioUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type MatriculaUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput> | MatriculaCreateWithoutTurmaInput[] | MatriculaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutTurmaInput | MatriculaCreateOrConnectWithoutTurmaInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutTurmaInput | MatriculaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: MatriculaCreateManyTurmaInputEnvelope
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutTurmaInput | MatriculaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutTurmaInput | MatriculaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput> | NotaCreateWithoutTurmaInput[] | NotaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutTurmaInput | NotaCreateOrConnectWithoutTurmaInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutTurmaInput | NotaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: NotaCreateManyTurmaInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutTurmaInput | NotaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutTurmaInput | NotaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput> | FaltaCreateWithoutTurmaInput[] | FaltaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutTurmaInput | FaltaCreateOrConnectWithoutTurmaInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutTurmaInput | FaltaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: FaltaCreateManyTurmaInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutTurmaInput | FaltaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutTurmaInput | FaltaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput> | ProfessorDisciplinaCreateWithoutTurmaInput[] | ProfessorDisciplinaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutTurmaInput | ProfessorDisciplinaCreateOrConnectWithoutTurmaInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutTurmaInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: ProfessorDisciplinaCreateManyTurmaInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutTurmaInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutTurmaInput | ProfessorDisciplinaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type PlanejamentoUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput> | PlanejamentoCreateWithoutTurmaInput[] | PlanejamentoUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutTurmaInput | PlanejamentoCreateOrConnectWithoutTurmaInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutTurmaInput | PlanejamentoUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: PlanejamentoCreateManyTurmaInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutTurmaInput | PlanejamentoUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutTurmaInput | PlanejamentoUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type UsuarioUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput> | UsuarioCreateWithoutTurmaInput[] | UsuarioUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutTurmaInput | UsuarioCreateOrConnectWithoutTurmaInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutTurmaInput | UsuarioUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: UsuarioCreateManyTurmaInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutTurmaInput | UsuarioUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutTurmaInput | UsuarioUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type MatriculaUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput> | MatriculaCreateWithoutTurmaInput[] | MatriculaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutTurmaInput | MatriculaCreateOrConnectWithoutTurmaInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutTurmaInput | MatriculaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: MatriculaCreateManyTurmaInputEnvelope
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutTurmaInput | MatriculaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutTurmaInput | MatriculaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput> | NotaCreateWithoutTurmaInput[] | NotaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutTurmaInput | NotaCreateOrConnectWithoutTurmaInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutTurmaInput | NotaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: NotaCreateManyTurmaInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutTurmaInput | NotaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutTurmaInput | NotaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput> | FaltaCreateWithoutTurmaInput[] | FaltaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutTurmaInput | FaltaCreateOrConnectWithoutTurmaInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutTurmaInput | FaltaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: FaltaCreateManyTurmaInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutTurmaInput | FaltaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutTurmaInput | FaltaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput> | ProfessorDisciplinaCreateWithoutTurmaInput[] | ProfessorDisciplinaUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutTurmaInput | ProfessorDisciplinaCreateOrConnectWithoutTurmaInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutTurmaInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: ProfessorDisciplinaCreateManyTurmaInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutTurmaInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutTurmaInput | ProfessorDisciplinaUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput> | PlanejamentoCreateWithoutTurmaInput[] | PlanejamentoUncheckedCreateWithoutTurmaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutTurmaInput | PlanejamentoCreateOrConnectWithoutTurmaInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutTurmaInput | PlanejamentoUpsertWithWhereUniqueWithoutTurmaInput[]
    createMany?: PlanejamentoCreateManyTurmaInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutTurmaInput | PlanejamentoUpdateWithWhereUniqueWithoutTurmaInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutTurmaInput | PlanejamentoUpdateManyWithWhereWithoutTurmaInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type MatriculaCreateNestedManyWithoutAlunoInput = {
    create?: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput> | MatriculaCreateWithoutAlunoInput[] | MatriculaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutAlunoInput | MatriculaCreateOrConnectWithoutAlunoInput[]
    createMany?: MatriculaCreateManyAlunoInputEnvelope
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaCreateNestedManyWithoutAlunoInput = {
    create?: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput> | NotaCreateWithoutAlunoInput[] | NotaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutAlunoInput | NotaCreateOrConnectWithoutAlunoInput[]
    createMany?: NotaCreateManyAlunoInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaCreateNestedManyWithoutAlunoInput = {
    create?: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput> | FaltaCreateWithoutAlunoInput[] | FaltaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutAlunoInput | FaltaCreateOrConnectWithoutAlunoInput[]
    createMany?: FaltaCreateManyAlunoInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type MatriculaUncheckedCreateNestedManyWithoutAlunoInput = {
    create?: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput> | MatriculaCreateWithoutAlunoInput[] | MatriculaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutAlunoInput | MatriculaCreateOrConnectWithoutAlunoInput[]
    createMany?: MatriculaCreateManyAlunoInputEnvelope
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
  }

  export type NotaUncheckedCreateNestedManyWithoutAlunoInput = {
    create?: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput> | NotaCreateWithoutAlunoInput[] | NotaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutAlunoInput | NotaCreateOrConnectWithoutAlunoInput[]
    createMany?: NotaCreateManyAlunoInputEnvelope
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
  }

  export type FaltaUncheckedCreateNestedManyWithoutAlunoInput = {
    create?: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput> | FaltaCreateWithoutAlunoInput[] | FaltaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutAlunoInput | FaltaCreateOrConnectWithoutAlunoInput[]
    createMany?: FaltaCreateManyAlunoInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type EnumGeneroFieldUpdateOperationsInput = {
    set?: $Enums.Genero
  }

  export type EnumStatusInscricaoFieldUpdateOperationsInput = {
    set?: $Enums.StatusInscricao
  }

  export type MatriculaUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput> | MatriculaCreateWithoutAlunoInput[] | MatriculaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutAlunoInput | MatriculaCreateOrConnectWithoutAlunoInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutAlunoInput | MatriculaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: MatriculaCreateManyAlunoInputEnvelope
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutAlunoInput | MatriculaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutAlunoInput | MatriculaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput> | NotaCreateWithoutAlunoInput[] | NotaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutAlunoInput | NotaCreateOrConnectWithoutAlunoInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutAlunoInput | NotaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: NotaCreateManyAlunoInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutAlunoInput | NotaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutAlunoInput | NotaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput> | FaltaCreateWithoutAlunoInput[] | FaltaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutAlunoInput | FaltaCreateOrConnectWithoutAlunoInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutAlunoInput | FaltaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: FaltaCreateManyAlunoInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutAlunoInput | FaltaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutAlunoInput | FaltaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type MatriculaUncheckedUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput> | MatriculaCreateWithoutAlunoInput[] | MatriculaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: MatriculaCreateOrConnectWithoutAlunoInput | MatriculaCreateOrConnectWithoutAlunoInput[]
    upsert?: MatriculaUpsertWithWhereUniqueWithoutAlunoInput | MatriculaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: MatriculaCreateManyAlunoInputEnvelope
    set?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    disconnect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    delete?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    connect?: MatriculaWhereUniqueInput | MatriculaWhereUniqueInput[]
    update?: MatriculaUpdateWithWhereUniqueWithoutAlunoInput | MatriculaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: MatriculaUpdateManyWithWhereWithoutAlunoInput | MatriculaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
  }

  export type NotaUncheckedUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput> | NotaCreateWithoutAlunoInput[] | NotaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: NotaCreateOrConnectWithoutAlunoInput | NotaCreateOrConnectWithoutAlunoInput[]
    upsert?: NotaUpsertWithWhereUniqueWithoutAlunoInput | NotaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: NotaCreateManyAlunoInputEnvelope
    set?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    disconnect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    delete?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    connect?: NotaWhereUniqueInput | NotaWhereUniqueInput[]
    update?: NotaUpdateWithWhereUniqueWithoutAlunoInput | NotaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: NotaUpdateManyWithWhereWithoutAlunoInput | NotaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: NotaScalarWhereInput | NotaScalarWhereInput[]
  }

  export type FaltaUncheckedUpdateManyWithoutAlunoNestedInput = {
    create?: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput> | FaltaCreateWithoutAlunoInput[] | FaltaUncheckedCreateWithoutAlunoInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutAlunoInput | FaltaCreateOrConnectWithoutAlunoInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutAlunoInput | FaltaUpsertWithWhereUniqueWithoutAlunoInput[]
    createMany?: FaltaCreateManyAlunoInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutAlunoInput | FaltaUpdateWithWhereUniqueWithoutAlunoInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutAlunoInput | FaltaUpdateManyWithWhereWithoutAlunoInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type AlunoCreateNestedOneWithoutMatriculasInput = {
    create?: XOR<AlunoCreateWithoutMatriculasInput, AlunoUncheckedCreateWithoutMatriculasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutMatriculasInput
    connect?: AlunoWhereUniqueInput
  }

  export type TurmaCreateNestedOneWithoutMatriculasInput = {
    create?: XOR<TurmaCreateWithoutMatriculasInput, TurmaUncheckedCreateWithoutMatriculasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutMatriculasInput
    connect?: TurmaWhereUniqueInput
  }

  export type UsuarioCreateNestedManyWithoutMatriculasInput = {
    create?: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput> | UsuarioCreateWithoutMatriculasInput[] | UsuarioUncheckedCreateWithoutMatriculasInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutMatriculasInput | UsuarioCreateOrConnectWithoutMatriculasInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutMatriculasInput = {
    create?: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput> | UsuarioCreateWithoutMatriculasInput[] | UsuarioUncheckedCreateWithoutMatriculasInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutMatriculasInput | UsuarioCreateOrConnectWithoutMatriculasInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumStatusMatriculaFieldUpdateOperationsInput = {
    set?: $Enums.StatusMatricula
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type AlunoUpdateOneRequiredWithoutMatriculasNestedInput = {
    create?: XOR<AlunoCreateWithoutMatriculasInput, AlunoUncheckedCreateWithoutMatriculasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutMatriculasInput
    upsert?: AlunoUpsertWithoutMatriculasInput
    connect?: AlunoWhereUniqueInput
    update?: XOR<XOR<AlunoUpdateToOneWithWhereWithoutMatriculasInput, AlunoUpdateWithoutMatriculasInput>, AlunoUncheckedUpdateWithoutMatriculasInput>
  }

  export type TurmaUpdateOneRequiredWithoutMatriculasNestedInput = {
    create?: XOR<TurmaCreateWithoutMatriculasInput, TurmaUncheckedCreateWithoutMatriculasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutMatriculasInput
    upsert?: TurmaUpsertWithoutMatriculasInput
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutMatriculasInput, TurmaUpdateWithoutMatriculasInput>, TurmaUncheckedUpdateWithoutMatriculasInput>
  }

  export type UsuarioUpdateManyWithoutMatriculasNestedInput = {
    create?: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput> | UsuarioCreateWithoutMatriculasInput[] | UsuarioUncheckedCreateWithoutMatriculasInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutMatriculasInput | UsuarioCreateOrConnectWithoutMatriculasInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutMatriculasInput | UsuarioUpsertWithWhereUniqueWithoutMatriculasInput[]
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutMatriculasInput | UsuarioUpdateWithWhereUniqueWithoutMatriculasInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutMatriculasInput | UsuarioUpdateManyWithWhereWithoutMatriculasInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type UsuarioUncheckedUpdateManyWithoutMatriculasNestedInput = {
    create?: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput> | UsuarioCreateWithoutMatriculasInput[] | UsuarioUncheckedCreateWithoutMatriculasInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutMatriculasInput | UsuarioCreateOrConnectWithoutMatriculasInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutMatriculasInput | UsuarioUpsertWithWhereUniqueWithoutMatriculasInput[]
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutMatriculasInput | UsuarioUpdateWithWhereUniqueWithoutMatriculasInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutMatriculasInput | UsuarioUpdateManyWithWhereWithoutMatriculasInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type AlunoCreateNestedOneWithoutNotasInput = {
    create?: XOR<AlunoCreateWithoutNotasInput, AlunoUncheckedCreateWithoutNotasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutNotasInput
    connect?: AlunoWhereUniqueInput
  }

  export type TurmaCreateNestedOneWithoutNotasInput = {
    create?: XOR<TurmaCreateWithoutNotasInput, TurmaUncheckedCreateWithoutNotasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutNotasInput
    connect?: TurmaWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutNotasInput = {
    create?: XOR<UsuarioCreateWithoutNotasInput, UsuarioUncheckedCreateWithoutNotasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutNotasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type AlunoUpdateOneRequiredWithoutNotasNestedInput = {
    create?: XOR<AlunoCreateWithoutNotasInput, AlunoUncheckedCreateWithoutNotasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutNotasInput
    upsert?: AlunoUpsertWithoutNotasInput
    connect?: AlunoWhereUniqueInput
    update?: XOR<XOR<AlunoUpdateToOneWithWhereWithoutNotasInput, AlunoUpdateWithoutNotasInput>, AlunoUncheckedUpdateWithoutNotasInput>
  }

  export type TurmaUpdateOneRequiredWithoutNotasNestedInput = {
    create?: XOR<TurmaCreateWithoutNotasInput, TurmaUncheckedCreateWithoutNotasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutNotasInput
    upsert?: TurmaUpsertWithoutNotasInput
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutNotasInput, TurmaUpdateWithoutNotasInput>, TurmaUncheckedUpdateWithoutNotasInput>
  }

  export type UsuarioUpdateOneRequiredWithoutNotasNestedInput = {
    create?: XOR<UsuarioCreateWithoutNotasInput, UsuarioUncheckedCreateWithoutNotasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutNotasInput
    upsert?: UsuarioUpsertWithoutNotasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutNotasInput, UsuarioUpdateWithoutNotasInput>, UsuarioUncheckedUpdateWithoutNotasInput>
  }

  export type EnumRhRoleFieldUpdateOperationsInput = {
    set?: $Enums.RhRole
  }

  export type ProfessorDisciplinaCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput> | ProfessorDisciplinaCreateWithoutDisciplinaInput[] | ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput | ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput[]
    createMany?: ProfessorDisciplinaCreateManyDisciplinaInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type PlanejamentoCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput> | PlanejamentoCreateWithoutDisciplinaInput[] | PlanejamentoUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutDisciplinaInput | PlanejamentoCreateOrConnectWithoutDisciplinaInput[]
    createMany?: PlanejamentoCreateManyDisciplinaInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type FaltaCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput> | FaltaCreateWithoutDisciplinaInput[] | FaltaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutDisciplinaInput | FaltaCreateOrConnectWithoutDisciplinaInput[]
    createMany?: FaltaCreateManyDisciplinaInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type ProfessorDisciplinaUncheckedCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput> | ProfessorDisciplinaCreateWithoutDisciplinaInput[] | ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput | ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput[]
    createMany?: ProfessorDisciplinaCreateManyDisciplinaInputEnvelope
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
  }

  export type PlanejamentoUncheckedCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput> | PlanejamentoCreateWithoutDisciplinaInput[] | PlanejamentoUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutDisciplinaInput | PlanejamentoCreateOrConnectWithoutDisciplinaInput[]
    createMany?: PlanejamentoCreateManyDisciplinaInputEnvelope
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
  }

  export type FaltaUncheckedCreateNestedManyWithoutDisciplinaInput = {
    create?: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput> | FaltaCreateWithoutDisciplinaInput[] | FaltaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutDisciplinaInput | FaltaCreateOrConnectWithoutDisciplinaInput[]
    createMany?: FaltaCreateManyDisciplinaInputEnvelope
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
  }

  export type ProfessorDisciplinaUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput> | ProfessorDisciplinaCreateWithoutDisciplinaInput[] | ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput | ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutDisciplinaInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: ProfessorDisciplinaCreateManyDisciplinaInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutDisciplinaInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutDisciplinaInput | ProfessorDisciplinaUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type PlanejamentoUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput> | PlanejamentoCreateWithoutDisciplinaInput[] | PlanejamentoUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutDisciplinaInput | PlanejamentoCreateOrConnectWithoutDisciplinaInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutDisciplinaInput | PlanejamentoUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: PlanejamentoCreateManyDisciplinaInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutDisciplinaInput | PlanejamentoUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutDisciplinaInput | PlanejamentoUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type FaltaUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput> | FaltaCreateWithoutDisciplinaInput[] | FaltaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutDisciplinaInput | FaltaCreateOrConnectWithoutDisciplinaInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutDisciplinaInput | FaltaUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: FaltaCreateManyDisciplinaInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutDisciplinaInput | FaltaUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutDisciplinaInput | FaltaUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput> | ProfessorDisciplinaCreateWithoutDisciplinaInput[] | ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput | ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput[]
    upsert?: ProfessorDisciplinaUpsertWithWhereUniqueWithoutDisciplinaInput | ProfessorDisciplinaUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: ProfessorDisciplinaCreateManyDisciplinaInputEnvelope
    set?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    disconnect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    delete?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    connect?: ProfessorDisciplinaWhereUniqueInput | ProfessorDisciplinaWhereUniqueInput[]
    update?: ProfessorDisciplinaUpdateWithWhereUniqueWithoutDisciplinaInput | ProfessorDisciplinaUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: ProfessorDisciplinaUpdateManyWithWhereWithoutDisciplinaInput | ProfessorDisciplinaUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
  }

  export type PlanejamentoUncheckedUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput> | PlanejamentoCreateWithoutDisciplinaInput[] | PlanejamentoUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutDisciplinaInput | PlanejamentoCreateOrConnectWithoutDisciplinaInput[]
    upsert?: PlanejamentoUpsertWithWhereUniqueWithoutDisciplinaInput | PlanejamentoUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: PlanejamentoCreateManyDisciplinaInputEnvelope
    set?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    disconnect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    delete?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    connect?: PlanejamentoWhereUniqueInput | PlanejamentoWhereUniqueInput[]
    update?: PlanejamentoUpdateWithWhereUniqueWithoutDisciplinaInput | PlanejamentoUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: PlanejamentoUpdateManyWithWhereWithoutDisciplinaInput | PlanejamentoUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
  }

  export type FaltaUncheckedUpdateManyWithoutDisciplinaNestedInput = {
    create?: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput> | FaltaCreateWithoutDisciplinaInput[] | FaltaUncheckedCreateWithoutDisciplinaInput[]
    connectOrCreate?: FaltaCreateOrConnectWithoutDisciplinaInput | FaltaCreateOrConnectWithoutDisciplinaInput[]
    upsert?: FaltaUpsertWithWhereUniqueWithoutDisciplinaInput | FaltaUpsertWithWhereUniqueWithoutDisciplinaInput[]
    createMany?: FaltaCreateManyDisciplinaInputEnvelope
    set?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    disconnect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    delete?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    connect?: FaltaWhereUniqueInput | FaltaWhereUniqueInput[]
    update?: FaltaUpdateWithWhereUniqueWithoutDisciplinaInput | FaltaUpdateWithWhereUniqueWithoutDisciplinaInput[]
    updateMany?: FaltaUpdateManyWithWhereWithoutDisciplinaInput | FaltaUpdateManyWithWhereWithoutDisciplinaInput[]
    deleteMany?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutProfessorDisciplinasInput = {
    create?: XOR<UsuarioCreateWithoutProfessorDisciplinasInput, UsuarioUncheckedCreateWithoutProfessorDisciplinasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutProfessorDisciplinasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type DisciplinaCreateNestedOneWithoutProfessoresInput = {
    create?: XOR<DisciplinaCreateWithoutProfessoresInput, DisciplinaUncheckedCreateWithoutProfessoresInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutProfessoresInput
    connect?: DisciplinaWhereUniqueInput
  }

  export type TurmaCreateNestedOneWithoutProfessorDisciplinasInput = {
    create?: XOR<TurmaCreateWithoutProfessorDisciplinasInput, TurmaUncheckedCreateWithoutProfessorDisciplinasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorDisciplinasInput
    connect?: TurmaWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutProfessorDisciplinasNestedInput = {
    create?: XOR<UsuarioCreateWithoutProfessorDisciplinasInput, UsuarioUncheckedCreateWithoutProfessorDisciplinasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutProfessorDisciplinasInput
    upsert?: UsuarioUpsertWithoutProfessorDisciplinasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutProfessorDisciplinasInput, UsuarioUpdateWithoutProfessorDisciplinasInput>, UsuarioUncheckedUpdateWithoutProfessorDisciplinasInput>
  }

  export type DisciplinaUpdateOneRequiredWithoutProfessoresNestedInput = {
    create?: XOR<DisciplinaCreateWithoutProfessoresInput, DisciplinaUncheckedCreateWithoutProfessoresInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutProfessoresInput
    upsert?: DisciplinaUpsertWithoutProfessoresInput
    connect?: DisciplinaWhereUniqueInput
    update?: XOR<XOR<DisciplinaUpdateToOneWithWhereWithoutProfessoresInput, DisciplinaUpdateWithoutProfessoresInput>, DisciplinaUncheckedUpdateWithoutProfessoresInput>
  }

  export type TurmaUpdateOneRequiredWithoutProfessorDisciplinasNestedInput = {
    create?: XOR<TurmaCreateWithoutProfessorDisciplinasInput, TurmaUncheckedCreateWithoutProfessorDisciplinasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutProfessorDisciplinasInput
    upsert?: TurmaUpsertWithoutProfessorDisciplinasInput
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutProfessorDisciplinasInput, TurmaUpdateWithoutProfessorDisciplinasInput>, TurmaUncheckedUpdateWithoutProfessorDisciplinasInput>
  }

  export type PlanejamentoCreateconteudosInput = {
    set: string[]
  }

  export type PlanejamentoCreaterecursosInput = {
    set: string[]
  }

  export type DisciplinaCreateNestedOneWithoutPlanejamentosInput = {
    create?: XOR<DisciplinaCreateWithoutPlanejamentosInput, DisciplinaUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutPlanejamentosInput
    connect?: DisciplinaWhereUniqueInput
  }

  export type TurmaCreateNestedOneWithoutPlanejamentosInput = {
    create?: XOR<TurmaCreateWithoutPlanejamentosInput, TurmaUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutPlanejamentosInput
    connect?: TurmaWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutPlanejamentosInput = {
    create?: XOR<UsuarioCreateWithoutPlanejamentosInput, UsuarioUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPlanejamentosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type PlanoAulaCreateNestedManyWithoutPlanejamentoInput = {
    create?: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput> | PlanoAulaCreateWithoutPlanejamentoInput[] | PlanoAulaUncheckedCreateWithoutPlanejamentoInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutPlanejamentoInput | PlanoAulaCreateOrConnectWithoutPlanejamentoInput[]
    createMany?: PlanoAulaCreateManyPlanejamentoInputEnvelope
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
  }

  export type PlanoAulaUncheckedCreateNestedManyWithoutPlanejamentoInput = {
    create?: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput> | PlanoAulaCreateWithoutPlanejamentoInput[] | PlanoAulaUncheckedCreateWithoutPlanejamentoInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutPlanejamentoInput | PlanoAulaCreateOrConnectWithoutPlanejamentoInput[]
    createMany?: PlanoAulaCreateManyPlanejamentoInputEnvelope
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
  }

  export type PlanejamentoUpdateconteudosInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PlanejamentoUpdaterecursosInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumStatusPlanejamentoFieldUpdateOperationsInput = {
    set?: $Enums.StatusPlanejamento
  }

  export type DisciplinaUpdateOneRequiredWithoutPlanejamentosNestedInput = {
    create?: XOR<DisciplinaCreateWithoutPlanejamentosInput, DisciplinaUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutPlanejamentosInput
    upsert?: DisciplinaUpsertWithoutPlanejamentosInput
    connect?: DisciplinaWhereUniqueInput
    update?: XOR<XOR<DisciplinaUpdateToOneWithWhereWithoutPlanejamentosInput, DisciplinaUpdateWithoutPlanejamentosInput>, DisciplinaUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type TurmaUpdateOneRequiredWithoutPlanejamentosNestedInput = {
    create?: XOR<TurmaCreateWithoutPlanejamentosInput, TurmaUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutPlanejamentosInput
    upsert?: TurmaUpsertWithoutPlanejamentosInput
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutPlanejamentosInput, TurmaUpdateWithoutPlanejamentosInput>, TurmaUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type UsuarioUpdateOneRequiredWithoutPlanejamentosNestedInput = {
    create?: XOR<UsuarioCreateWithoutPlanejamentosInput, UsuarioUncheckedCreateWithoutPlanejamentosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPlanejamentosInput
    upsert?: UsuarioUpsertWithoutPlanejamentosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutPlanejamentosInput, UsuarioUpdateWithoutPlanejamentosInput>, UsuarioUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type PlanoAulaUpdateManyWithoutPlanejamentoNestedInput = {
    create?: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput> | PlanoAulaCreateWithoutPlanejamentoInput[] | PlanoAulaUncheckedCreateWithoutPlanejamentoInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutPlanejamentoInput | PlanoAulaCreateOrConnectWithoutPlanejamentoInput[]
    upsert?: PlanoAulaUpsertWithWhereUniqueWithoutPlanejamentoInput | PlanoAulaUpsertWithWhereUniqueWithoutPlanejamentoInput[]
    createMany?: PlanoAulaCreateManyPlanejamentoInputEnvelope
    set?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    disconnect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    delete?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    update?: PlanoAulaUpdateWithWhereUniqueWithoutPlanejamentoInput | PlanoAulaUpdateWithWhereUniqueWithoutPlanejamentoInput[]
    updateMany?: PlanoAulaUpdateManyWithWhereWithoutPlanejamentoInput | PlanoAulaUpdateManyWithWhereWithoutPlanejamentoInput[]
    deleteMany?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
  }

  export type PlanoAulaUncheckedUpdateManyWithoutPlanejamentoNestedInput = {
    create?: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput> | PlanoAulaCreateWithoutPlanejamentoInput[] | PlanoAulaUncheckedCreateWithoutPlanejamentoInput[]
    connectOrCreate?: PlanoAulaCreateOrConnectWithoutPlanejamentoInput | PlanoAulaCreateOrConnectWithoutPlanejamentoInput[]
    upsert?: PlanoAulaUpsertWithWhereUniqueWithoutPlanejamentoInput | PlanoAulaUpsertWithWhereUniqueWithoutPlanejamentoInput[]
    createMany?: PlanoAulaCreateManyPlanejamentoInputEnvelope
    set?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    disconnect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    delete?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    connect?: PlanoAulaWhereUniqueInput | PlanoAulaWhereUniqueInput[]
    update?: PlanoAulaUpdateWithWhereUniqueWithoutPlanejamentoInput | PlanoAulaUpdateWithWhereUniqueWithoutPlanejamentoInput[]
    updateMany?: PlanoAulaUpdateManyWithWhereWithoutPlanejamentoInput | PlanoAulaUpdateManyWithWhereWithoutPlanejamentoInput[]
    deleteMany?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
  }

  export type PlanoAulaCreatemateriaisInput = {
    set: string[]
  }

  export type PlanejamentoCreateNestedOneWithoutPlanosAulaInput = {
    create?: XOR<PlanejamentoCreateWithoutPlanosAulaInput, PlanejamentoUncheckedCreateWithoutPlanosAulaInput>
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutPlanosAulaInput
    connect?: PlanejamentoWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutPlanosAulaInput = {
    create?: XOR<UsuarioCreateWithoutPlanosAulaInput, UsuarioUncheckedCreateWithoutPlanosAulaInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPlanosAulaInput
    connect?: UsuarioWhereUniqueInput
  }

  export type PlanoAulaUpdatemateriaisInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PlanejamentoUpdateOneRequiredWithoutPlanosAulaNestedInput = {
    create?: XOR<PlanejamentoCreateWithoutPlanosAulaInput, PlanejamentoUncheckedCreateWithoutPlanosAulaInput>
    connectOrCreate?: PlanejamentoCreateOrConnectWithoutPlanosAulaInput
    upsert?: PlanejamentoUpsertWithoutPlanosAulaInput
    connect?: PlanejamentoWhereUniqueInput
    update?: XOR<XOR<PlanejamentoUpdateToOneWithWhereWithoutPlanosAulaInput, PlanejamentoUpdateWithoutPlanosAulaInput>, PlanejamentoUncheckedUpdateWithoutPlanosAulaInput>
  }

  export type UsuarioUpdateOneRequiredWithoutPlanosAulaNestedInput = {
    create?: XOR<UsuarioCreateWithoutPlanosAulaInput, UsuarioUncheckedCreateWithoutPlanosAulaInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPlanosAulaInput
    upsert?: UsuarioUpsertWithoutPlanosAulaInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutPlanosAulaInput, UsuarioUpdateWithoutPlanosAulaInput>, UsuarioUncheckedUpdateWithoutPlanosAulaInput>
  }

  export type AlunoCreateNestedOneWithoutFaltasInput = {
    create?: XOR<AlunoCreateWithoutFaltasInput, AlunoUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutFaltasInput
    connect?: AlunoWhereUniqueInput
  }

  export type TurmaCreateNestedOneWithoutFaltasInput = {
    create?: XOR<TurmaCreateWithoutFaltasInput, TurmaUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutFaltasInput
    connect?: TurmaWhereUniqueInput
  }

  export type DisciplinaCreateNestedOneWithoutFaltasInput = {
    create?: XOR<DisciplinaCreateWithoutFaltasInput, DisciplinaUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutFaltasInput
    connect?: DisciplinaWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutFaltasProfessorInput = {
    create?: XOR<UsuarioCreateWithoutFaltasProfessorInput, UsuarioUncheckedCreateWithoutFaltasProfessorInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasProfessorInput
    connect?: UsuarioWhereUniqueInput
  }

  export type UsuarioCreateNestedManyWithoutFaltasAlunoInput = {
    create?: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput> | UsuarioCreateWithoutFaltasAlunoInput[] | UsuarioUncheckedCreateWithoutFaltasAlunoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasAlunoInput | UsuarioCreateOrConnectWithoutFaltasAlunoInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput = {
    create?: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput> | UsuarioCreateWithoutFaltasAlunoInput[] | UsuarioUncheckedCreateWithoutFaltasAlunoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasAlunoInput | UsuarioCreateOrConnectWithoutFaltasAlunoInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type EnumStatusFaltaFieldUpdateOperationsInput = {
    set?: $Enums.StatusFalta
  }

  export type AlunoUpdateOneRequiredWithoutFaltasNestedInput = {
    create?: XOR<AlunoCreateWithoutFaltasInput, AlunoUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: AlunoCreateOrConnectWithoutFaltasInput
    upsert?: AlunoUpsertWithoutFaltasInput
    connect?: AlunoWhereUniqueInput
    update?: XOR<XOR<AlunoUpdateToOneWithWhereWithoutFaltasInput, AlunoUpdateWithoutFaltasInput>, AlunoUncheckedUpdateWithoutFaltasInput>
  }

  export type TurmaUpdateOneRequiredWithoutFaltasNestedInput = {
    create?: XOR<TurmaCreateWithoutFaltasInput, TurmaUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: TurmaCreateOrConnectWithoutFaltasInput
    upsert?: TurmaUpsertWithoutFaltasInput
    connect?: TurmaWhereUniqueInput
    update?: XOR<XOR<TurmaUpdateToOneWithWhereWithoutFaltasInput, TurmaUpdateWithoutFaltasInput>, TurmaUncheckedUpdateWithoutFaltasInput>
  }

  export type DisciplinaUpdateOneRequiredWithoutFaltasNestedInput = {
    create?: XOR<DisciplinaCreateWithoutFaltasInput, DisciplinaUncheckedCreateWithoutFaltasInput>
    connectOrCreate?: DisciplinaCreateOrConnectWithoutFaltasInput
    upsert?: DisciplinaUpsertWithoutFaltasInput
    connect?: DisciplinaWhereUniqueInput
    update?: XOR<XOR<DisciplinaUpdateToOneWithWhereWithoutFaltasInput, DisciplinaUpdateWithoutFaltasInput>, DisciplinaUncheckedUpdateWithoutFaltasInput>
  }

  export type UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput = {
    create?: XOR<UsuarioCreateWithoutFaltasProfessorInput, UsuarioUncheckedCreateWithoutFaltasProfessorInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasProfessorInput
    upsert?: UsuarioUpsertWithoutFaltasProfessorInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutFaltasProfessorInput, UsuarioUpdateWithoutFaltasProfessorInput>, UsuarioUncheckedUpdateWithoutFaltasProfessorInput>
  }

  export type UsuarioUpdateManyWithoutFaltasAlunoNestedInput = {
    create?: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput> | UsuarioCreateWithoutFaltasAlunoInput[] | UsuarioUncheckedCreateWithoutFaltasAlunoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasAlunoInput | UsuarioCreateOrConnectWithoutFaltasAlunoInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutFaltasAlunoInput | UsuarioUpsertWithWhereUniqueWithoutFaltasAlunoInput[]
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutFaltasAlunoInput | UsuarioUpdateWithWhereUniqueWithoutFaltasAlunoInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutFaltasAlunoInput | UsuarioUpdateManyWithWhereWithoutFaltasAlunoInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput = {
    create?: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput> | UsuarioCreateWithoutFaltasAlunoInput[] | UsuarioUncheckedCreateWithoutFaltasAlunoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutFaltasAlunoInput | UsuarioCreateOrConnectWithoutFaltasAlunoInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutFaltasAlunoInput | UsuarioUpsertWithWhereUniqueWithoutFaltasAlunoInput[]
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutFaltasAlunoInput | UsuarioUpdateWithWhereUniqueWithoutFaltasAlunoInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutFaltasAlunoInput | UsuarioUpdateManyWithWhereWithoutFaltasAlunoInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumTurnoFilter<$PrismaModel = never> = {
    equals?: $Enums.Turno | EnumTurnoFieldRefInput<$PrismaModel>
    in?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    notIn?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    not?: NestedEnumTurnoFilter<$PrismaModel> | $Enums.Turno
  }

  export type NestedEnumTurnoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Turno | EnumTurnoFieldRefInput<$PrismaModel>
    in?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    notIn?: $Enums.Turno[] | ListEnumTurnoFieldRefInput<$PrismaModel>
    not?: NestedEnumTurnoWithAggregatesFilter<$PrismaModel> | $Enums.Turno
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTurnoFilter<$PrismaModel>
    _max?: NestedEnumTurnoFilter<$PrismaModel>
  }

  export type NestedEnumGeneroFilter<$PrismaModel = never> = {
    equals?: $Enums.Genero | EnumGeneroFieldRefInput<$PrismaModel>
    in?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    notIn?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    not?: NestedEnumGeneroFilter<$PrismaModel> | $Enums.Genero
  }

  export type NestedEnumStatusInscricaoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusInscricao | EnumStatusInscricaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusInscricaoFilter<$PrismaModel> | $Enums.StatusInscricao
  }

  export type NestedEnumGeneroWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Genero | EnumGeneroFieldRefInput<$PrismaModel>
    in?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    notIn?: $Enums.Genero[] | ListEnumGeneroFieldRefInput<$PrismaModel>
    not?: NestedEnumGeneroWithAggregatesFilter<$PrismaModel> | $Enums.Genero
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGeneroFilter<$PrismaModel>
    _max?: NestedEnumGeneroFilter<$PrismaModel>
  }

  export type NestedEnumStatusInscricaoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusInscricao | EnumStatusInscricaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusInscricao[] | ListEnumStatusInscricaoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusInscricaoWithAggregatesFilter<$PrismaModel> | $Enums.StatusInscricao
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusInscricaoFilter<$PrismaModel>
    _max?: NestedEnumStatusInscricaoFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumStatusMatriculaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMatricula | EnumStatusMatriculaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMatriculaFilter<$PrismaModel> | $Enums.StatusMatricula
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumStatusMatriculaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusMatricula | EnumStatusMatriculaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusMatricula[] | ListEnumStatusMatriculaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusMatriculaWithAggregatesFilter<$PrismaModel> | $Enums.StatusMatricula
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusMatriculaFilter<$PrismaModel>
    _max?: NestedEnumStatusMatriculaFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumRhRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.RhRole | EnumRhRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRhRoleFilter<$PrismaModel> | $Enums.RhRole
  }

  export type NestedEnumRhRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RhRole | EnumRhRoleFieldRefInput<$PrismaModel>
    in?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.RhRole[] | ListEnumRhRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRhRoleWithAggregatesFilter<$PrismaModel> | $Enums.RhRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRhRoleFilter<$PrismaModel>
    _max?: NestedEnumRhRoleFilter<$PrismaModel>
  }

  export type NestedEnumStatusPlanejamentoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPlanejamento | EnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusPlanejamentoFilter<$PrismaModel> | $Enums.StatusPlanejamento
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumStatusPlanejamentoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusPlanejamento | EnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusPlanejamento[] | ListEnumStatusPlanejamentoFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusPlanejamentoWithAggregatesFilter<$PrismaModel> | $Enums.StatusPlanejamento
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusPlanejamentoFilter<$PrismaModel>
    _max?: NestedEnumStatusPlanejamentoFilter<$PrismaModel>
  }

  export type NestedEnumStatusFaltaFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFalta | EnumStatusFaltaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFaltaFilter<$PrismaModel> | $Enums.StatusFalta
  }

  export type NestedEnumStatusFaltaWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusFalta | EnumStatusFaltaFieldRefInput<$PrismaModel>
    in?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusFalta[] | ListEnumStatusFaltaFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusFaltaWithAggregatesFilter<$PrismaModel> | $Enums.StatusFalta
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusFaltaFilter<$PrismaModel>
    _max?: NestedEnumStatusFaltaFilter<$PrismaModel>
  }

  export type TurmaCreateWithoutAlunosInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutAlunosInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutAlunosInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutAlunosInput, TurmaUncheckedCreateWithoutAlunosInput>
  }

  export type MatriculaCreateWithoutUsuariosInput = {
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    aluno: AlunoCreateNestedOneWithoutMatriculasInput
    turma: TurmaCreateNestedOneWithoutMatriculasInput
  }

  export type MatriculaUncheckedCreateWithoutUsuariosInput = {
    id?: number
    alunoId: number
    turmaId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
  }

  export type MatriculaCreateOrConnectWithoutUsuariosInput = {
    where: MatriculaWhereUniqueInput
    create: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput>
  }

  export type NotaCreateWithoutProfessorInput = {
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
    aluno: AlunoCreateNestedOneWithoutNotasInput
    turma: TurmaCreateNestedOneWithoutNotasInput
  }

  export type NotaUncheckedCreateWithoutProfessorInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
  }

  export type NotaCreateOrConnectWithoutProfessorInput = {
    where: NotaWhereUniqueInput
    create: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput>
  }

  export type NotaCreateManyProfessorInputEnvelope = {
    data: NotaCreateManyProfessorInput | NotaCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type FaltaCreateWithoutUsuariosInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    aluno: AlunoCreateNestedOneWithoutFaltasInput
    turma: TurmaCreateNestedOneWithoutFaltasInput
    disciplina: DisciplinaCreateNestedOneWithoutFaltasInput
    professor: UsuarioCreateNestedOneWithoutFaltasProfessorInput
  }

  export type FaltaUncheckedCreateWithoutUsuariosInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type FaltaCreateOrConnectWithoutUsuariosInput = {
    where: FaltaWhereUniqueInput
    create: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput>
  }

  export type FaltaCreateWithoutProfessorInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    aluno: AlunoCreateNestedOneWithoutFaltasInput
    turma: TurmaCreateNestedOneWithoutFaltasInput
    disciplina: DisciplinaCreateNestedOneWithoutFaltasInput
    usuarios?: UsuarioCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUncheckedCreateWithoutProfessorInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaCreateOrConnectWithoutProfessorInput = {
    where: FaltaWhereUniqueInput
    create: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput>
  }

  export type FaltaCreateManyProfessorInputEnvelope = {
    data: FaltaCreateManyProfessorInput | FaltaCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type PlanoAulaCreateWithoutProfessorInput = {
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    planejamento: PlanejamentoCreateNestedOneWithoutPlanosAulaInput
  }

  export type PlanoAulaUncheckedCreateWithoutProfessorInput = {
    id?: number
    planejamentoId: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
  }

  export type PlanoAulaCreateOrConnectWithoutProfessorInput = {
    where: PlanoAulaWhereUniqueInput
    create: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput>
  }

  export type PlanoAulaCreateManyProfessorInputEnvelope = {
    data: PlanoAulaCreateManyProfessorInput | PlanoAulaCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type PlanejamentoCreateWithoutProfessorInput = {
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    disciplina: DisciplinaCreateNestedOneWithoutPlanejamentosInput
    turma: TurmaCreateNestedOneWithoutPlanejamentosInput
    planosAula?: PlanoAulaCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoUncheckedCreateWithoutProfessorInput = {
    id?: number
    disciplinaId: number
    turmaId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoCreateOrConnectWithoutProfessorInput = {
    where: PlanejamentoWhereUniqueInput
    create: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput>
  }

  export type PlanejamentoCreateManyProfessorInputEnvelope = {
    data: PlanejamentoCreateManyProfessorInput | PlanejamentoCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type ProfessorDisciplinaCreateWithoutProfessorInput = {
    anoLetivo: number
    disciplina: DisciplinaCreateNestedOneWithoutProfessoresInput
    turma: TurmaCreateNestedOneWithoutProfessorDisciplinasInput
  }

  export type ProfessorDisciplinaUncheckedCreateWithoutProfessorInput = {
    disciplinaId: number
    turmaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaCreateOrConnectWithoutProfessorInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    create: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput>
  }

  export type ProfessorDisciplinaCreateManyProfessorInputEnvelope = {
    data: ProfessorDisciplinaCreateManyProfessorInput | ProfessorDisciplinaCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type TurmaCreateWithoutProfessorInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutProfessorInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutProfessorInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput>
  }

  export type TurmaCreateManyProfessorInputEnvelope = {
    data: TurmaCreateManyProfessorInput | TurmaCreateManyProfessorInput[]
    skipDuplicates?: boolean
  }

  export type TurmaUpsertWithoutAlunosInput = {
    update: XOR<TurmaUpdateWithoutAlunosInput, TurmaUncheckedUpdateWithoutAlunosInput>
    create: XOR<TurmaCreateWithoutAlunosInput, TurmaUncheckedCreateWithoutAlunosInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutAlunosInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutAlunosInput, TurmaUncheckedUpdateWithoutAlunosInput>
  }

  export type TurmaUpdateWithoutAlunosInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutAlunosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type MatriculaUpsertWithWhereUniqueWithoutUsuariosInput = {
    where: MatriculaWhereUniqueInput
    update: XOR<MatriculaUpdateWithoutUsuariosInput, MatriculaUncheckedUpdateWithoutUsuariosInput>
    create: XOR<MatriculaCreateWithoutUsuariosInput, MatriculaUncheckedCreateWithoutUsuariosInput>
  }

  export type MatriculaUpdateWithWhereUniqueWithoutUsuariosInput = {
    where: MatriculaWhereUniqueInput
    data: XOR<MatriculaUpdateWithoutUsuariosInput, MatriculaUncheckedUpdateWithoutUsuariosInput>
  }

  export type MatriculaUpdateManyWithWhereWithoutUsuariosInput = {
    where: MatriculaScalarWhereInput
    data: XOR<MatriculaUpdateManyMutationInput, MatriculaUncheckedUpdateManyWithoutUsuariosInput>
  }

  export type MatriculaScalarWhereInput = {
    AND?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
    OR?: MatriculaScalarWhereInput[]
    NOT?: MatriculaScalarWhereInput | MatriculaScalarWhereInput[]
    id?: IntFilter<"Matricula"> | number
    alunoId?: IntFilter<"Matricula"> | number
    turmaId?: IntFilter<"Matricula"> | number
    anoLetivo?: IntFilter<"Matricula"> | number
    dataMatricula?: DateTimeFilter<"Matricula"> | Date | string
    dataRenovacao?: DateTimeNullableFilter<"Matricula"> | Date | string | null
    statusMatricula?: EnumStatusMatriculaFilter<"Matricula"> | $Enums.StatusMatricula
    numeroMatricula?: StringFilter<"Matricula"> | string
    valorMensalidade?: DecimalFilter<"Matricula"> | Decimal | DecimalJsLike | number | string
    desconto?: DecimalNullableFilter<"Matricula"> | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFilter<"Matricula"> | string
    observacao?: StringNullableFilter<"Matricula"> | string | null
    ativo?: BoolFilter<"Matricula"> | boolean
  }

  export type NotaUpsertWithWhereUniqueWithoutProfessorInput = {
    where: NotaWhereUniqueInput
    update: XOR<NotaUpdateWithoutProfessorInput, NotaUncheckedUpdateWithoutProfessorInput>
    create: XOR<NotaCreateWithoutProfessorInput, NotaUncheckedCreateWithoutProfessorInput>
  }

  export type NotaUpdateWithWhereUniqueWithoutProfessorInput = {
    where: NotaWhereUniqueInput
    data: XOR<NotaUpdateWithoutProfessorInput, NotaUncheckedUpdateWithoutProfessorInput>
  }

  export type NotaUpdateManyWithWhereWithoutProfessorInput = {
    where: NotaScalarWhereInput
    data: XOR<NotaUpdateManyMutationInput, NotaUncheckedUpdateManyWithoutProfessorInput>
  }

  export type NotaScalarWhereInput = {
    AND?: NotaScalarWhereInput | NotaScalarWhereInput[]
    OR?: NotaScalarWhereInput[]
    NOT?: NotaScalarWhereInput | NotaScalarWhereInput[]
    id?: IntFilter<"Nota"> | number
    alunoId?: IntFilter<"Nota"> | number
    turmaId?: IntFilter<"Nota"> | number
    disciplina?: StringFilter<"Nota"> | string
    bimestre?: IntFilter<"Nota"> | number
    valor?: DecimalFilter<"Nota"> | Decimal | DecimalJsLike | number | string
    peso?: DecimalNullableFilter<"Nota"> | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFilter<"Nota"> | Date | string
    professorId?: IntFilter<"Nota"> | number
    observacao?: StringNullableFilter<"Nota"> | string | null
  }

  export type FaltaUpsertWithWhereUniqueWithoutUsuariosInput = {
    where: FaltaWhereUniqueInput
    update: XOR<FaltaUpdateWithoutUsuariosInput, FaltaUncheckedUpdateWithoutUsuariosInput>
    create: XOR<FaltaCreateWithoutUsuariosInput, FaltaUncheckedCreateWithoutUsuariosInput>
  }

  export type FaltaUpdateWithWhereUniqueWithoutUsuariosInput = {
    where: FaltaWhereUniqueInput
    data: XOR<FaltaUpdateWithoutUsuariosInput, FaltaUncheckedUpdateWithoutUsuariosInput>
  }

  export type FaltaUpdateManyWithWhereWithoutUsuariosInput = {
    where: FaltaScalarWhereInput
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyWithoutUsuariosInput>
  }

  export type FaltaScalarWhereInput = {
    AND?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
    OR?: FaltaScalarWhereInput[]
    NOT?: FaltaScalarWhereInput | FaltaScalarWhereInput[]
    id?: IntFilter<"Falta"> | number
    alunoId?: IntFilter<"Falta"> | number
    turmaId?: IntFilter<"Falta"> | number
    disciplinaId?: IntFilter<"Falta"> | number
    professorId?: IntFilter<"Falta"> | number
    data?: DateTimeFilter<"Falta"> | Date | string
    justificada?: BoolFilter<"Falta"> | boolean
    justificativa?: StringNullableFilter<"Falta"> | string | null
    observacao?: StringNullableFilter<"Falta"> | string | null
    status?: EnumStatusFaltaFilter<"Falta"> | $Enums.StatusFalta
    dataRegistro?: DateTimeFilter<"Falta"> | Date | string
    dataJustificativa?: DateTimeNullableFilter<"Falta"> | Date | string | null
  }

  export type FaltaUpsertWithWhereUniqueWithoutProfessorInput = {
    where: FaltaWhereUniqueInput
    update: XOR<FaltaUpdateWithoutProfessorInput, FaltaUncheckedUpdateWithoutProfessorInput>
    create: XOR<FaltaCreateWithoutProfessorInput, FaltaUncheckedCreateWithoutProfessorInput>
  }

  export type FaltaUpdateWithWhereUniqueWithoutProfessorInput = {
    where: FaltaWhereUniqueInput
    data: XOR<FaltaUpdateWithoutProfessorInput, FaltaUncheckedUpdateWithoutProfessorInput>
  }

  export type FaltaUpdateManyWithWhereWithoutProfessorInput = {
    where: FaltaScalarWhereInput
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyWithoutProfessorInput>
  }

  export type PlanoAulaUpsertWithWhereUniqueWithoutProfessorInput = {
    where: PlanoAulaWhereUniqueInput
    update: XOR<PlanoAulaUpdateWithoutProfessorInput, PlanoAulaUncheckedUpdateWithoutProfessorInput>
    create: XOR<PlanoAulaCreateWithoutProfessorInput, PlanoAulaUncheckedCreateWithoutProfessorInput>
  }

  export type PlanoAulaUpdateWithWhereUniqueWithoutProfessorInput = {
    where: PlanoAulaWhereUniqueInput
    data: XOR<PlanoAulaUpdateWithoutProfessorInput, PlanoAulaUncheckedUpdateWithoutProfessorInput>
  }

  export type PlanoAulaUpdateManyWithWhereWithoutProfessorInput = {
    where: PlanoAulaScalarWhereInput
    data: XOR<PlanoAulaUpdateManyMutationInput, PlanoAulaUncheckedUpdateManyWithoutProfessorInput>
  }

  export type PlanoAulaScalarWhereInput = {
    AND?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
    OR?: PlanoAulaScalarWhereInput[]
    NOT?: PlanoAulaScalarWhereInput | PlanoAulaScalarWhereInput[]
    id?: IntFilter<"PlanoAula"> | number
    planejamentoId?: IntFilter<"PlanoAula"> | number
    titulo?: StringFilter<"PlanoAula"> | string
    objetivo?: StringFilter<"PlanoAula"> | string
    duracao?: IntFilter<"PlanoAula"> | number
    materiais?: StringNullableListFilter<"PlanoAula">
    desenvolvimento?: StringFilter<"PlanoAula"> | string
    avaliacao?: StringFilter<"PlanoAula"> | string
    data?: DateTimeFilter<"PlanoAula"> | Date | string
    observacao?: StringNullableFilter<"PlanoAula"> | string | null
    professorId?: IntFilter<"PlanoAula"> | number
  }

  export type PlanejamentoUpsertWithWhereUniqueWithoutProfessorInput = {
    where: PlanejamentoWhereUniqueInput
    update: XOR<PlanejamentoUpdateWithoutProfessorInput, PlanejamentoUncheckedUpdateWithoutProfessorInput>
    create: XOR<PlanejamentoCreateWithoutProfessorInput, PlanejamentoUncheckedCreateWithoutProfessorInput>
  }

  export type PlanejamentoUpdateWithWhereUniqueWithoutProfessorInput = {
    where: PlanejamentoWhereUniqueInput
    data: XOR<PlanejamentoUpdateWithoutProfessorInput, PlanejamentoUncheckedUpdateWithoutProfessorInput>
  }

  export type PlanejamentoUpdateManyWithWhereWithoutProfessorInput = {
    where: PlanejamentoScalarWhereInput
    data: XOR<PlanejamentoUpdateManyMutationInput, PlanejamentoUncheckedUpdateManyWithoutProfessorInput>
  }

  export type PlanejamentoScalarWhereInput = {
    AND?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
    OR?: PlanejamentoScalarWhereInput[]
    NOT?: PlanejamentoScalarWhereInput | PlanejamentoScalarWhereInput[]
    id?: IntFilter<"Planejamento"> | number
    disciplinaId?: IntFilter<"Planejamento"> | number
    turmaId?: IntFilter<"Planejamento"> | number
    professorId?: IntFilter<"Planejamento"> | number
    bimestre?: IntFilter<"Planejamento"> | number
    anoLetivo?: IntFilter<"Planejamento"> | number
    objetivos?: StringFilter<"Planejamento"> | string
    conteudos?: StringNullableListFilter<"Planejamento">
    metodologia?: StringFilter<"Planejamento"> | string
    recursos?: StringNullableListFilter<"Planejamento">
    avaliacao?: StringFilter<"Planejamento"> | string
    cronograma?: JsonFilter<"Planejamento">
    observacao?: StringNullableFilter<"Planejamento"> | string | null
    status?: EnumStatusPlanejamentoFilter<"Planejamento"> | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFilter<"Planejamento"> | Date | string
    dataPublicacao?: DateTimeNullableFilter<"Planejamento"> | Date | string | null
    ultimaAtualizacao?: DateTimeFilter<"Planejamento"> | Date | string
  }

  export type ProfessorDisciplinaUpsertWithWhereUniqueWithoutProfessorInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    update: XOR<ProfessorDisciplinaUpdateWithoutProfessorInput, ProfessorDisciplinaUncheckedUpdateWithoutProfessorInput>
    create: XOR<ProfessorDisciplinaCreateWithoutProfessorInput, ProfessorDisciplinaUncheckedCreateWithoutProfessorInput>
  }

  export type ProfessorDisciplinaUpdateWithWhereUniqueWithoutProfessorInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    data: XOR<ProfessorDisciplinaUpdateWithoutProfessorInput, ProfessorDisciplinaUncheckedUpdateWithoutProfessorInput>
  }

  export type ProfessorDisciplinaUpdateManyWithWhereWithoutProfessorInput = {
    where: ProfessorDisciplinaScalarWhereInput
    data: XOR<ProfessorDisciplinaUpdateManyMutationInput, ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorInput>
  }

  export type ProfessorDisciplinaScalarWhereInput = {
    AND?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
    OR?: ProfessorDisciplinaScalarWhereInput[]
    NOT?: ProfessorDisciplinaScalarWhereInput | ProfessorDisciplinaScalarWhereInput[]
    professorId?: IntFilter<"ProfessorDisciplina"> | number
    disciplinaId?: IntFilter<"ProfessorDisciplina"> | number
    turmaId?: IntFilter<"ProfessorDisciplina"> | number
    anoLetivo?: IntFilter<"ProfessorDisciplina"> | number
  }

  export type TurmaUpsertWithWhereUniqueWithoutProfessorInput = {
    where: TurmaWhereUniqueInput
    update: XOR<TurmaUpdateWithoutProfessorInput, TurmaUncheckedUpdateWithoutProfessorInput>
    create: XOR<TurmaCreateWithoutProfessorInput, TurmaUncheckedCreateWithoutProfessorInput>
  }

  export type TurmaUpdateWithWhereUniqueWithoutProfessorInput = {
    where: TurmaWhereUniqueInput
    data: XOR<TurmaUpdateWithoutProfessorInput, TurmaUncheckedUpdateWithoutProfessorInput>
  }

  export type TurmaUpdateManyWithWhereWithoutProfessorInput = {
    where: TurmaScalarWhereInput
    data: XOR<TurmaUpdateManyMutationInput, TurmaUncheckedUpdateManyWithoutProfessorInput>
  }

  export type TurmaScalarWhereInput = {
    AND?: TurmaScalarWhereInput | TurmaScalarWhereInput[]
    OR?: TurmaScalarWhereInput[]
    NOT?: TurmaScalarWhereInput | TurmaScalarWhereInput[]
    id?: IntFilter<"Turma"> | number
    nome?: StringFilter<"Turma"> | string
    ano?: IntFilter<"Turma"> | number
    turno?: EnumTurnoFilter<"Turma"> | $Enums.Turno
    professorId?: IntFilter<"Turma"> | number
    capacidade?: IntFilter<"Turma"> | number
    ativo?: BoolFilter<"Turma"> | boolean
    dataCriacao?: DateTimeFilter<"Turma"> | Date | string
  }

  export type UsuarioCreateWithoutTurmasInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutTurmasInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutTurmasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutTurmasInput, UsuarioUncheckedCreateWithoutTurmasInput>
  }

  export type UsuarioCreateWithoutTurmaInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutTurmaInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutTurmaInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput>
  }

  export type UsuarioCreateManyTurmaInputEnvelope = {
    data: UsuarioCreateManyTurmaInput | UsuarioCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type MatriculaCreateWithoutTurmaInput = {
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    aluno: AlunoCreateNestedOneWithoutMatriculasInput
    usuarios?: UsuarioCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaUncheckedCreateWithoutTurmaInput = {
    id?: number
    alunoId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaCreateOrConnectWithoutTurmaInput = {
    where: MatriculaWhereUniqueInput
    create: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput>
  }

  export type MatriculaCreateManyTurmaInputEnvelope = {
    data: MatriculaCreateManyTurmaInput | MatriculaCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type NotaCreateWithoutTurmaInput = {
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
    aluno: AlunoCreateNestedOneWithoutNotasInput
    professor: UsuarioCreateNestedOneWithoutNotasInput
  }

  export type NotaUncheckedCreateWithoutTurmaInput = {
    id?: number
    alunoId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type NotaCreateOrConnectWithoutTurmaInput = {
    where: NotaWhereUniqueInput
    create: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput>
  }

  export type NotaCreateManyTurmaInputEnvelope = {
    data: NotaCreateManyTurmaInput | NotaCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type FaltaCreateWithoutTurmaInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    aluno: AlunoCreateNestedOneWithoutFaltasInput
    disciplina: DisciplinaCreateNestedOneWithoutFaltasInput
    professor: UsuarioCreateNestedOneWithoutFaltasProfessorInput
    usuarios?: UsuarioCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUncheckedCreateWithoutTurmaInput = {
    id?: number
    alunoId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaCreateOrConnectWithoutTurmaInput = {
    where: FaltaWhereUniqueInput
    create: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput>
  }

  export type FaltaCreateManyTurmaInputEnvelope = {
    data: FaltaCreateManyTurmaInput | FaltaCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type ProfessorDisciplinaCreateWithoutTurmaInput = {
    anoLetivo: number
    professor: UsuarioCreateNestedOneWithoutProfessorDisciplinasInput
    disciplina: DisciplinaCreateNestedOneWithoutProfessoresInput
  }

  export type ProfessorDisciplinaUncheckedCreateWithoutTurmaInput = {
    professorId: number
    disciplinaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaCreateOrConnectWithoutTurmaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    create: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput>
  }

  export type ProfessorDisciplinaCreateManyTurmaInputEnvelope = {
    data: ProfessorDisciplinaCreateManyTurmaInput | ProfessorDisciplinaCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type PlanejamentoCreateWithoutTurmaInput = {
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    disciplina: DisciplinaCreateNestedOneWithoutPlanejamentosInput
    professor: UsuarioCreateNestedOneWithoutPlanejamentosInput
    planosAula?: PlanoAulaCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoUncheckedCreateWithoutTurmaInput = {
    id?: number
    disciplinaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoCreateOrConnectWithoutTurmaInput = {
    where: PlanejamentoWhereUniqueInput
    create: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput>
  }

  export type PlanejamentoCreateManyTurmaInputEnvelope = {
    data: PlanejamentoCreateManyTurmaInput | PlanejamentoCreateManyTurmaInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutTurmasInput = {
    update: XOR<UsuarioUpdateWithoutTurmasInput, UsuarioUncheckedUpdateWithoutTurmasInput>
    create: XOR<UsuarioCreateWithoutTurmasInput, UsuarioUncheckedCreateWithoutTurmasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutTurmasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutTurmasInput, UsuarioUncheckedUpdateWithoutTurmasInput>
  }

  export type UsuarioUpdateWithoutTurmasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutTurmasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUpsertWithWhereUniqueWithoutTurmaInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutTurmaInput, UsuarioUncheckedUpdateWithoutTurmaInput>
    create: XOR<UsuarioCreateWithoutTurmaInput, UsuarioUncheckedCreateWithoutTurmaInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutTurmaInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutTurmaInput, UsuarioUncheckedUpdateWithoutTurmaInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutTurmaInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutTurmaInput>
  }

  export type UsuarioScalarWhereInput = {
    AND?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    OR?: UsuarioScalarWhereInput[]
    NOT?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    id?: IntFilter<"Usuario"> | number
    nome?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    senha?: StringFilter<"Usuario"> | string
    role?: EnumUserRoleFilter<"Usuario"> | $Enums.UserRole
    ativo?: BoolFilter<"Usuario"> | boolean
    dataCadastro?: DateTimeFilter<"Usuario"> | Date | string
    avatar?: StringNullableFilter<"Usuario"> | string | null
    turmaId?: IntNullableFilter<"Usuario"> | number | null
  }

  export type MatriculaUpsertWithWhereUniqueWithoutTurmaInput = {
    where: MatriculaWhereUniqueInput
    update: XOR<MatriculaUpdateWithoutTurmaInput, MatriculaUncheckedUpdateWithoutTurmaInput>
    create: XOR<MatriculaCreateWithoutTurmaInput, MatriculaUncheckedCreateWithoutTurmaInput>
  }

  export type MatriculaUpdateWithWhereUniqueWithoutTurmaInput = {
    where: MatriculaWhereUniqueInput
    data: XOR<MatriculaUpdateWithoutTurmaInput, MatriculaUncheckedUpdateWithoutTurmaInput>
  }

  export type MatriculaUpdateManyWithWhereWithoutTurmaInput = {
    where: MatriculaScalarWhereInput
    data: XOR<MatriculaUpdateManyMutationInput, MatriculaUncheckedUpdateManyWithoutTurmaInput>
  }

  export type NotaUpsertWithWhereUniqueWithoutTurmaInput = {
    where: NotaWhereUniqueInput
    update: XOR<NotaUpdateWithoutTurmaInput, NotaUncheckedUpdateWithoutTurmaInput>
    create: XOR<NotaCreateWithoutTurmaInput, NotaUncheckedCreateWithoutTurmaInput>
  }

  export type NotaUpdateWithWhereUniqueWithoutTurmaInput = {
    where: NotaWhereUniqueInput
    data: XOR<NotaUpdateWithoutTurmaInput, NotaUncheckedUpdateWithoutTurmaInput>
  }

  export type NotaUpdateManyWithWhereWithoutTurmaInput = {
    where: NotaScalarWhereInput
    data: XOR<NotaUpdateManyMutationInput, NotaUncheckedUpdateManyWithoutTurmaInput>
  }

  export type FaltaUpsertWithWhereUniqueWithoutTurmaInput = {
    where: FaltaWhereUniqueInput
    update: XOR<FaltaUpdateWithoutTurmaInput, FaltaUncheckedUpdateWithoutTurmaInput>
    create: XOR<FaltaCreateWithoutTurmaInput, FaltaUncheckedCreateWithoutTurmaInput>
  }

  export type FaltaUpdateWithWhereUniqueWithoutTurmaInput = {
    where: FaltaWhereUniqueInput
    data: XOR<FaltaUpdateWithoutTurmaInput, FaltaUncheckedUpdateWithoutTurmaInput>
  }

  export type FaltaUpdateManyWithWhereWithoutTurmaInput = {
    where: FaltaScalarWhereInput
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyWithoutTurmaInput>
  }

  export type ProfessorDisciplinaUpsertWithWhereUniqueWithoutTurmaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    update: XOR<ProfessorDisciplinaUpdateWithoutTurmaInput, ProfessorDisciplinaUncheckedUpdateWithoutTurmaInput>
    create: XOR<ProfessorDisciplinaCreateWithoutTurmaInput, ProfessorDisciplinaUncheckedCreateWithoutTurmaInput>
  }

  export type ProfessorDisciplinaUpdateWithWhereUniqueWithoutTurmaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    data: XOR<ProfessorDisciplinaUpdateWithoutTurmaInput, ProfessorDisciplinaUncheckedUpdateWithoutTurmaInput>
  }

  export type ProfessorDisciplinaUpdateManyWithWhereWithoutTurmaInput = {
    where: ProfessorDisciplinaScalarWhereInput
    data: XOR<ProfessorDisciplinaUpdateManyMutationInput, ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaInput>
  }

  export type PlanejamentoUpsertWithWhereUniqueWithoutTurmaInput = {
    where: PlanejamentoWhereUniqueInput
    update: XOR<PlanejamentoUpdateWithoutTurmaInput, PlanejamentoUncheckedUpdateWithoutTurmaInput>
    create: XOR<PlanejamentoCreateWithoutTurmaInput, PlanejamentoUncheckedCreateWithoutTurmaInput>
  }

  export type PlanejamentoUpdateWithWhereUniqueWithoutTurmaInput = {
    where: PlanejamentoWhereUniqueInput
    data: XOR<PlanejamentoUpdateWithoutTurmaInput, PlanejamentoUncheckedUpdateWithoutTurmaInput>
  }

  export type PlanejamentoUpdateManyWithWhereWithoutTurmaInput = {
    where: PlanejamentoScalarWhereInput
    data: XOR<PlanejamentoUpdateManyMutationInput, PlanejamentoUncheckedUpdateManyWithoutTurmaInput>
  }

  export type MatriculaCreateWithoutAlunoInput = {
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    turma: TurmaCreateNestedOneWithoutMatriculasInput
    usuarios?: UsuarioCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaUncheckedCreateWithoutAlunoInput = {
    id?: number
    turmaId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutMatriculasInput
  }

  export type MatriculaCreateOrConnectWithoutAlunoInput = {
    where: MatriculaWhereUniqueInput
    create: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput>
  }

  export type MatriculaCreateManyAlunoInputEnvelope = {
    data: MatriculaCreateManyAlunoInput | MatriculaCreateManyAlunoInput[]
    skipDuplicates?: boolean
  }

  export type NotaCreateWithoutAlunoInput = {
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
    turma: TurmaCreateNestedOneWithoutNotasInput
    professor: UsuarioCreateNestedOneWithoutNotasInput
  }

  export type NotaUncheckedCreateWithoutAlunoInput = {
    id?: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type NotaCreateOrConnectWithoutAlunoInput = {
    where: NotaWhereUniqueInput
    create: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput>
  }

  export type NotaCreateManyAlunoInputEnvelope = {
    data: NotaCreateManyAlunoInput | NotaCreateManyAlunoInput[]
    skipDuplicates?: boolean
  }

  export type FaltaCreateWithoutAlunoInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    turma: TurmaCreateNestedOneWithoutFaltasInput
    disciplina: DisciplinaCreateNestedOneWithoutFaltasInput
    professor: UsuarioCreateNestedOneWithoutFaltasProfessorInput
    usuarios?: UsuarioCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUncheckedCreateWithoutAlunoInput = {
    id?: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaCreateOrConnectWithoutAlunoInput = {
    where: FaltaWhereUniqueInput
    create: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput>
  }

  export type FaltaCreateManyAlunoInputEnvelope = {
    data: FaltaCreateManyAlunoInput | FaltaCreateManyAlunoInput[]
    skipDuplicates?: boolean
  }

  export type MatriculaUpsertWithWhereUniqueWithoutAlunoInput = {
    where: MatriculaWhereUniqueInput
    update: XOR<MatriculaUpdateWithoutAlunoInput, MatriculaUncheckedUpdateWithoutAlunoInput>
    create: XOR<MatriculaCreateWithoutAlunoInput, MatriculaUncheckedCreateWithoutAlunoInput>
  }

  export type MatriculaUpdateWithWhereUniqueWithoutAlunoInput = {
    where: MatriculaWhereUniqueInput
    data: XOR<MatriculaUpdateWithoutAlunoInput, MatriculaUncheckedUpdateWithoutAlunoInput>
  }

  export type MatriculaUpdateManyWithWhereWithoutAlunoInput = {
    where: MatriculaScalarWhereInput
    data: XOR<MatriculaUpdateManyMutationInput, MatriculaUncheckedUpdateManyWithoutAlunoInput>
  }

  export type NotaUpsertWithWhereUniqueWithoutAlunoInput = {
    where: NotaWhereUniqueInput
    update: XOR<NotaUpdateWithoutAlunoInput, NotaUncheckedUpdateWithoutAlunoInput>
    create: XOR<NotaCreateWithoutAlunoInput, NotaUncheckedCreateWithoutAlunoInput>
  }

  export type NotaUpdateWithWhereUniqueWithoutAlunoInput = {
    where: NotaWhereUniqueInput
    data: XOR<NotaUpdateWithoutAlunoInput, NotaUncheckedUpdateWithoutAlunoInput>
  }

  export type NotaUpdateManyWithWhereWithoutAlunoInput = {
    where: NotaScalarWhereInput
    data: XOR<NotaUpdateManyMutationInput, NotaUncheckedUpdateManyWithoutAlunoInput>
  }

  export type FaltaUpsertWithWhereUniqueWithoutAlunoInput = {
    where: FaltaWhereUniqueInput
    update: XOR<FaltaUpdateWithoutAlunoInput, FaltaUncheckedUpdateWithoutAlunoInput>
    create: XOR<FaltaCreateWithoutAlunoInput, FaltaUncheckedCreateWithoutAlunoInput>
  }

  export type FaltaUpdateWithWhereUniqueWithoutAlunoInput = {
    where: FaltaWhereUniqueInput
    data: XOR<FaltaUpdateWithoutAlunoInput, FaltaUncheckedUpdateWithoutAlunoInput>
  }

  export type FaltaUpdateManyWithWhereWithoutAlunoInput = {
    where: FaltaScalarWhereInput
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyWithoutAlunoInput>
  }

  export type AlunoCreateWithoutMatriculasInput = {
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    notas?: NotaCreateNestedManyWithoutAlunoInput
    faltas?: FaltaCreateNestedManyWithoutAlunoInput
  }

  export type AlunoUncheckedCreateWithoutMatriculasInput = {
    id?: number
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    notas?: NotaUncheckedCreateNestedManyWithoutAlunoInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutAlunoInput
  }

  export type AlunoCreateOrConnectWithoutMatriculasInput = {
    where: AlunoWhereUniqueInput
    create: XOR<AlunoCreateWithoutMatriculasInput, AlunoUncheckedCreateWithoutMatriculasInput>
  }

  export type TurmaCreateWithoutMatriculasInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutMatriculasInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutMatriculasInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutMatriculasInput, TurmaUncheckedCreateWithoutMatriculasInput>
  }

  export type UsuarioCreateWithoutMatriculasInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutMatriculasInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutMatriculasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput>
  }

  export type AlunoUpsertWithoutMatriculasInput = {
    update: XOR<AlunoUpdateWithoutMatriculasInput, AlunoUncheckedUpdateWithoutMatriculasInput>
    create: XOR<AlunoCreateWithoutMatriculasInput, AlunoUncheckedCreateWithoutMatriculasInput>
    where?: AlunoWhereInput
  }

  export type AlunoUpdateToOneWithWhereWithoutMatriculasInput = {
    where?: AlunoWhereInput
    data: XOR<AlunoUpdateWithoutMatriculasInput, AlunoUncheckedUpdateWithoutMatriculasInput>
  }

  export type AlunoUpdateWithoutMatriculasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    notas?: NotaUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUpdateManyWithoutAlunoNestedInput
  }

  export type AlunoUncheckedUpdateWithoutMatriculasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    notas?: NotaUncheckedUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutAlunoNestedInput
  }

  export type TurmaUpsertWithoutMatriculasInput = {
    update: XOR<TurmaUpdateWithoutMatriculasInput, TurmaUncheckedUpdateWithoutMatriculasInput>
    create: XOR<TurmaCreateWithoutMatriculasInput, TurmaUncheckedCreateWithoutMatriculasInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutMatriculasInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutMatriculasInput, TurmaUncheckedUpdateWithoutMatriculasInput>
  }

  export type TurmaUpdateWithoutMatriculasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutMatriculasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type UsuarioUpsertWithWhereUniqueWithoutMatriculasInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutMatriculasInput, UsuarioUncheckedUpdateWithoutMatriculasInput>
    create: XOR<UsuarioCreateWithoutMatriculasInput, UsuarioUncheckedCreateWithoutMatriculasInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutMatriculasInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutMatriculasInput, UsuarioUncheckedUpdateWithoutMatriculasInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutMatriculasInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutMatriculasInput>
  }

  export type AlunoCreateWithoutNotasInput = {
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaCreateNestedManyWithoutAlunoInput
    faltas?: FaltaCreateNestedManyWithoutAlunoInput
  }

  export type AlunoUncheckedCreateWithoutNotasInput = {
    id?: number
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutAlunoInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutAlunoInput
  }

  export type AlunoCreateOrConnectWithoutNotasInput = {
    where: AlunoWhereUniqueInput
    create: XOR<AlunoCreateWithoutNotasInput, AlunoUncheckedCreateWithoutNotasInput>
  }

  export type TurmaCreateWithoutNotasInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutNotasInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutNotasInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutNotasInput, TurmaUncheckedCreateWithoutNotasInput>
  }

  export type UsuarioCreateWithoutNotasInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutNotasInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutNotasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutNotasInput, UsuarioUncheckedCreateWithoutNotasInput>
  }

  export type AlunoUpsertWithoutNotasInput = {
    update: XOR<AlunoUpdateWithoutNotasInput, AlunoUncheckedUpdateWithoutNotasInput>
    create: XOR<AlunoCreateWithoutNotasInput, AlunoUncheckedCreateWithoutNotasInput>
    where?: AlunoWhereInput
  }

  export type AlunoUpdateToOneWithWhereWithoutNotasInput = {
    where?: AlunoWhereInput
    data: XOR<AlunoUpdateWithoutNotasInput, AlunoUncheckedUpdateWithoutNotasInput>
  }

  export type AlunoUpdateWithoutNotasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUpdateManyWithoutAlunoNestedInput
  }

  export type AlunoUncheckedUpdateWithoutNotasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUncheckedUpdateManyWithoutAlunoNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutAlunoNestedInput
  }

  export type TurmaUpsertWithoutNotasInput = {
    update: XOR<TurmaUpdateWithoutNotasInput, TurmaUncheckedUpdateWithoutNotasInput>
    create: XOR<TurmaCreateWithoutNotasInput, TurmaUncheckedCreateWithoutNotasInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutNotasInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutNotasInput, TurmaUncheckedUpdateWithoutNotasInput>
  }

  export type TurmaUpdateWithoutNotasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutNotasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type UsuarioUpsertWithoutNotasInput = {
    update: XOR<UsuarioUpdateWithoutNotasInput, UsuarioUncheckedUpdateWithoutNotasInput>
    create: XOR<UsuarioCreateWithoutNotasInput, UsuarioUncheckedCreateWithoutNotasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutNotasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutNotasInput, UsuarioUncheckedUpdateWithoutNotasInput>
  }

  export type UsuarioUpdateWithoutNotasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutNotasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type ProfessorDisciplinaCreateWithoutDisciplinaInput = {
    anoLetivo: number
    professor: UsuarioCreateNestedOneWithoutProfessorDisciplinasInput
    turma: TurmaCreateNestedOneWithoutProfessorDisciplinasInput
  }

  export type ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput = {
    professorId: number
    turmaId: number
    anoLetivo: number
  }

  export type ProfessorDisciplinaCreateOrConnectWithoutDisciplinaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    create: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput>
  }

  export type ProfessorDisciplinaCreateManyDisciplinaInputEnvelope = {
    data: ProfessorDisciplinaCreateManyDisciplinaInput | ProfessorDisciplinaCreateManyDisciplinaInput[]
    skipDuplicates?: boolean
  }

  export type PlanejamentoCreateWithoutDisciplinaInput = {
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    turma: TurmaCreateNestedOneWithoutPlanejamentosInput
    professor: UsuarioCreateNestedOneWithoutPlanejamentosInput
    planosAula?: PlanoAulaCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoUncheckedCreateWithoutDisciplinaInput = {
    id?: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutPlanejamentoInput
  }

  export type PlanejamentoCreateOrConnectWithoutDisciplinaInput = {
    where: PlanejamentoWhereUniqueInput
    create: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput>
  }

  export type PlanejamentoCreateManyDisciplinaInputEnvelope = {
    data: PlanejamentoCreateManyDisciplinaInput | PlanejamentoCreateManyDisciplinaInput[]
    skipDuplicates?: boolean
  }

  export type FaltaCreateWithoutDisciplinaInput = {
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    aluno: AlunoCreateNestedOneWithoutFaltasInput
    turma: TurmaCreateNestedOneWithoutFaltasInput
    professor: UsuarioCreateNestedOneWithoutFaltasProfessorInput
    usuarios?: UsuarioCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaUncheckedCreateWithoutDisciplinaInput = {
    id?: number
    alunoId: number
    turmaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutFaltasAlunoInput
  }

  export type FaltaCreateOrConnectWithoutDisciplinaInput = {
    where: FaltaWhereUniqueInput
    create: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput>
  }

  export type FaltaCreateManyDisciplinaInputEnvelope = {
    data: FaltaCreateManyDisciplinaInput | FaltaCreateManyDisciplinaInput[]
    skipDuplicates?: boolean
  }

  export type ProfessorDisciplinaUpsertWithWhereUniqueWithoutDisciplinaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    update: XOR<ProfessorDisciplinaUpdateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedUpdateWithoutDisciplinaInput>
    create: XOR<ProfessorDisciplinaCreateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedCreateWithoutDisciplinaInput>
  }

  export type ProfessorDisciplinaUpdateWithWhereUniqueWithoutDisciplinaInput = {
    where: ProfessorDisciplinaWhereUniqueInput
    data: XOR<ProfessorDisciplinaUpdateWithoutDisciplinaInput, ProfessorDisciplinaUncheckedUpdateWithoutDisciplinaInput>
  }

  export type ProfessorDisciplinaUpdateManyWithWhereWithoutDisciplinaInput = {
    where: ProfessorDisciplinaScalarWhereInput
    data: XOR<ProfessorDisciplinaUpdateManyMutationInput, ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaInput>
  }

  export type PlanejamentoUpsertWithWhereUniqueWithoutDisciplinaInput = {
    where: PlanejamentoWhereUniqueInput
    update: XOR<PlanejamentoUpdateWithoutDisciplinaInput, PlanejamentoUncheckedUpdateWithoutDisciplinaInput>
    create: XOR<PlanejamentoCreateWithoutDisciplinaInput, PlanejamentoUncheckedCreateWithoutDisciplinaInput>
  }

  export type PlanejamentoUpdateWithWhereUniqueWithoutDisciplinaInput = {
    where: PlanejamentoWhereUniqueInput
    data: XOR<PlanejamentoUpdateWithoutDisciplinaInput, PlanejamentoUncheckedUpdateWithoutDisciplinaInput>
  }

  export type PlanejamentoUpdateManyWithWhereWithoutDisciplinaInput = {
    where: PlanejamentoScalarWhereInput
    data: XOR<PlanejamentoUpdateManyMutationInput, PlanejamentoUncheckedUpdateManyWithoutDisciplinaInput>
  }

  export type FaltaUpsertWithWhereUniqueWithoutDisciplinaInput = {
    where: FaltaWhereUniqueInput
    update: XOR<FaltaUpdateWithoutDisciplinaInput, FaltaUncheckedUpdateWithoutDisciplinaInput>
    create: XOR<FaltaCreateWithoutDisciplinaInput, FaltaUncheckedCreateWithoutDisciplinaInput>
  }

  export type FaltaUpdateWithWhereUniqueWithoutDisciplinaInput = {
    where: FaltaWhereUniqueInput
    data: XOR<FaltaUpdateWithoutDisciplinaInput, FaltaUncheckedUpdateWithoutDisciplinaInput>
  }

  export type FaltaUpdateManyWithWhereWithoutDisciplinaInput = {
    where: FaltaScalarWhereInput
    data: XOR<FaltaUpdateManyMutationInput, FaltaUncheckedUpdateManyWithoutDisciplinaInput>
  }

  export type UsuarioCreateWithoutProfessorDisciplinasInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutProfessorDisciplinasInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutProfessorDisciplinasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutProfessorDisciplinasInput, UsuarioUncheckedCreateWithoutProfessorDisciplinasInput>
  }

  export type DisciplinaCreateWithoutProfessoresInput = {
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    planejamentos?: PlanejamentoCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaUncheckedCreateWithoutProfessoresInput = {
    id?: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaCreateOrConnectWithoutProfessoresInput = {
    where: DisciplinaWhereUniqueInput
    create: XOR<DisciplinaCreateWithoutProfessoresInput, DisciplinaUncheckedCreateWithoutProfessoresInput>
  }

  export type TurmaCreateWithoutProfessorDisciplinasInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutProfessorDisciplinasInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutProfessorDisciplinasInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutProfessorDisciplinasInput, TurmaUncheckedCreateWithoutProfessorDisciplinasInput>
  }

  export type UsuarioUpsertWithoutProfessorDisciplinasInput = {
    update: XOR<UsuarioUpdateWithoutProfessorDisciplinasInput, UsuarioUncheckedUpdateWithoutProfessorDisciplinasInput>
    create: XOR<UsuarioCreateWithoutProfessorDisciplinasInput, UsuarioUncheckedCreateWithoutProfessorDisciplinasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutProfessorDisciplinasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutProfessorDisciplinasInput, UsuarioUncheckedUpdateWithoutProfessorDisciplinasInput>
  }

  export type UsuarioUpdateWithoutProfessorDisciplinasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutProfessorDisciplinasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type DisciplinaUpsertWithoutProfessoresInput = {
    update: XOR<DisciplinaUpdateWithoutProfessoresInput, DisciplinaUncheckedUpdateWithoutProfessoresInput>
    create: XOR<DisciplinaCreateWithoutProfessoresInput, DisciplinaUncheckedCreateWithoutProfessoresInput>
    where?: DisciplinaWhereInput
  }

  export type DisciplinaUpdateToOneWithWhereWithoutProfessoresInput = {
    where?: DisciplinaWhereInput
    data: XOR<DisciplinaUpdateWithoutProfessoresInput, DisciplinaUncheckedUpdateWithoutProfessoresInput>
  }

  export type DisciplinaUpdateWithoutProfessoresInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planejamentos?: PlanejamentoUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUpdateManyWithoutDisciplinaNestedInput
  }

  export type DisciplinaUncheckedUpdateWithoutProfessoresInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutDisciplinaNestedInput
  }

  export type TurmaUpsertWithoutProfessorDisciplinasInput = {
    update: XOR<TurmaUpdateWithoutProfessorDisciplinasInput, TurmaUncheckedUpdateWithoutProfessorDisciplinasInput>
    create: XOR<TurmaCreateWithoutProfessorDisciplinasInput, TurmaUncheckedCreateWithoutProfessorDisciplinasInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutProfessorDisciplinasInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutProfessorDisciplinasInput, TurmaUncheckedUpdateWithoutProfessorDisciplinasInput>
  }

  export type TurmaUpdateWithoutProfessorDisciplinasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutProfessorDisciplinasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type DisciplinaCreateWithoutPlanejamentosInput = {
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaUncheckedCreateWithoutPlanejamentosInput = {
    id?: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutDisciplinaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaCreateOrConnectWithoutPlanejamentosInput = {
    where: DisciplinaWhereUniqueInput
    create: XOR<DisciplinaCreateWithoutPlanejamentosInput, DisciplinaUncheckedCreateWithoutPlanejamentosInput>
  }

  export type TurmaCreateWithoutPlanejamentosInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    faltas?: FaltaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutPlanejamentosInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    faltas?: FaltaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutPlanejamentosInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutPlanejamentosInput, TurmaUncheckedCreateWithoutPlanejamentosInput>
  }

  export type UsuarioCreateWithoutPlanejamentosInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutPlanejamentosInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutPlanejamentosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutPlanejamentosInput, UsuarioUncheckedCreateWithoutPlanejamentosInput>
  }

  export type PlanoAulaCreateWithoutPlanejamentoInput = {
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    professor: UsuarioCreateNestedOneWithoutPlanosAulaInput
  }

  export type PlanoAulaUncheckedCreateWithoutPlanejamentoInput = {
    id?: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    professorId: number
  }

  export type PlanoAulaCreateOrConnectWithoutPlanejamentoInput = {
    where: PlanoAulaWhereUniqueInput
    create: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput>
  }

  export type PlanoAulaCreateManyPlanejamentoInputEnvelope = {
    data: PlanoAulaCreateManyPlanejamentoInput | PlanoAulaCreateManyPlanejamentoInput[]
    skipDuplicates?: boolean
  }

  export type DisciplinaUpsertWithoutPlanejamentosInput = {
    update: XOR<DisciplinaUpdateWithoutPlanejamentosInput, DisciplinaUncheckedUpdateWithoutPlanejamentosInput>
    create: XOR<DisciplinaCreateWithoutPlanejamentosInput, DisciplinaUncheckedCreateWithoutPlanejamentosInput>
    where?: DisciplinaWhereInput
  }

  export type DisciplinaUpdateToOneWithWhereWithoutPlanejamentosInput = {
    where?: DisciplinaWhereInput
    data: XOR<DisciplinaUpdateWithoutPlanejamentosInput, DisciplinaUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type DisciplinaUpdateWithoutPlanejamentosInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUpdateManyWithoutDisciplinaNestedInput
  }

  export type DisciplinaUncheckedUpdateWithoutPlanejamentosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutDisciplinaNestedInput
  }

  export type TurmaUpsertWithoutPlanejamentosInput = {
    update: XOR<TurmaUpdateWithoutPlanejamentosInput, TurmaUncheckedUpdateWithoutPlanejamentosInput>
    create: XOR<TurmaCreateWithoutPlanejamentosInput, TurmaUncheckedCreateWithoutPlanejamentosInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutPlanejamentosInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutPlanejamentosInput, TurmaUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type TurmaUpdateWithoutPlanejamentosInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutPlanejamentosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type UsuarioUpsertWithoutPlanejamentosInput = {
    update: XOR<UsuarioUpdateWithoutPlanejamentosInput, UsuarioUncheckedUpdateWithoutPlanejamentosInput>
    create: XOR<UsuarioCreateWithoutPlanejamentosInput, UsuarioUncheckedCreateWithoutPlanejamentosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutPlanejamentosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutPlanejamentosInput, UsuarioUncheckedUpdateWithoutPlanejamentosInput>
  }

  export type UsuarioUpdateWithoutPlanejamentosInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutPlanejamentosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type PlanoAulaUpsertWithWhereUniqueWithoutPlanejamentoInput = {
    where: PlanoAulaWhereUniqueInput
    update: XOR<PlanoAulaUpdateWithoutPlanejamentoInput, PlanoAulaUncheckedUpdateWithoutPlanejamentoInput>
    create: XOR<PlanoAulaCreateWithoutPlanejamentoInput, PlanoAulaUncheckedCreateWithoutPlanejamentoInput>
  }

  export type PlanoAulaUpdateWithWhereUniqueWithoutPlanejamentoInput = {
    where: PlanoAulaWhereUniqueInput
    data: XOR<PlanoAulaUpdateWithoutPlanejamentoInput, PlanoAulaUncheckedUpdateWithoutPlanejamentoInput>
  }

  export type PlanoAulaUpdateManyWithWhereWithoutPlanejamentoInput = {
    where: PlanoAulaScalarWhereInput
    data: XOR<PlanoAulaUpdateManyMutationInput, PlanoAulaUncheckedUpdateManyWithoutPlanejamentoInput>
  }

  export type PlanejamentoCreateWithoutPlanosAulaInput = {
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
    disciplina: DisciplinaCreateNestedOneWithoutPlanejamentosInput
    turma: TurmaCreateNestedOneWithoutPlanejamentosInput
    professor: UsuarioCreateNestedOneWithoutPlanejamentosInput
  }

  export type PlanejamentoUncheckedCreateWithoutPlanosAulaInput = {
    id?: number
    disciplinaId: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
  }

  export type PlanejamentoCreateOrConnectWithoutPlanosAulaInput = {
    where: PlanejamentoWhereUniqueInput
    create: XOR<PlanejamentoCreateWithoutPlanosAulaInput, PlanejamentoUncheckedCreateWithoutPlanosAulaInput>
  }

  export type UsuarioCreateWithoutPlanosAulaInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutPlanosAulaInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutPlanosAulaInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutPlanosAulaInput, UsuarioUncheckedCreateWithoutPlanosAulaInput>
  }

  export type PlanejamentoUpsertWithoutPlanosAulaInput = {
    update: XOR<PlanejamentoUpdateWithoutPlanosAulaInput, PlanejamentoUncheckedUpdateWithoutPlanosAulaInput>
    create: XOR<PlanejamentoCreateWithoutPlanosAulaInput, PlanejamentoUncheckedCreateWithoutPlanosAulaInput>
    where?: PlanejamentoWhereInput
  }

  export type PlanejamentoUpdateToOneWithWhereWithoutPlanosAulaInput = {
    where?: PlanejamentoWhereInput
    data: XOR<PlanejamentoUpdateWithoutPlanosAulaInput, PlanejamentoUncheckedUpdateWithoutPlanosAulaInput>
  }

  export type PlanejamentoUpdateWithoutPlanosAulaInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    disciplina?: DisciplinaUpdateOneRequiredWithoutPlanejamentosNestedInput
    turma?: TurmaUpdateOneRequiredWithoutPlanejamentosNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutPlanejamentosNestedInput
  }

  export type PlanejamentoUncheckedUpdateWithoutPlanosAulaInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUpsertWithoutPlanosAulaInput = {
    update: XOR<UsuarioUpdateWithoutPlanosAulaInput, UsuarioUncheckedUpdateWithoutPlanosAulaInput>
    create: XOR<UsuarioCreateWithoutPlanosAulaInput, UsuarioUncheckedCreateWithoutPlanosAulaInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutPlanosAulaInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutPlanosAulaInput, UsuarioUncheckedUpdateWithoutPlanosAulaInput>
  }

  export type UsuarioUpdateWithoutPlanosAulaInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutPlanosAulaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type AlunoCreateWithoutFaltasInput = {
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaCreateNestedManyWithoutAlunoInput
    notas?: NotaCreateNestedManyWithoutAlunoInput
  }

  export type AlunoUncheckedCreateWithoutFaltasInput = {
    id?: number
    nome: string
    dataNascimento: Date | string
    genero: $Enums.Genero
    nif: string
    email: string
    telefone: string
    endereco: string
    nomePai: string
    nomeMae: string
    telefoneResponsavel: string
    responsavel: string
    contatoResponsavel: string
    dataInscricao?: Date | string
    numeroInscricao: string
    statusInscricao?: $Enums.StatusInscricao
    observacao?: string | null
    ativo?: boolean
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutAlunoInput
    notas?: NotaUncheckedCreateNestedManyWithoutAlunoInput
  }

  export type AlunoCreateOrConnectWithoutFaltasInput = {
    where: AlunoWhereUniqueInput
    create: XOR<AlunoCreateWithoutFaltasInput, AlunoUncheckedCreateWithoutFaltasInput>
  }

  export type TurmaCreateWithoutFaltasInput = {
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    professor: UsuarioCreateNestedOneWithoutTurmasInput
    alunos?: UsuarioCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaCreateNestedManyWithoutTurmaInput
    notas?: NotaCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutTurmaInput
  }

  export type TurmaUncheckedCreateWithoutFaltasInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    professorId: number
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
    alunos?: UsuarioUncheckedCreateNestedManyWithoutTurmaInput
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutTurmaInput
    notas?: NotaUncheckedCreateNestedManyWithoutTurmaInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutTurmaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutTurmaInput
  }

  export type TurmaCreateOrConnectWithoutFaltasInput = {
    where: TurmaWhereUniqueInput
    create: XOR<TurmaCreateWithoutFaltasInput, TurmaUncheckedCreateWithoutFaltasInput>
  }

  export type DisciplinaCreateWithoutFaltasInput = {
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaCreateNestedManyWithoutDisciplinaInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaUncheckedCreateWithoutFaltasInput = {
    id?: number
    nome: string
    codigo: string
    descricao: string
    cargaHoraria: number
    ativo?: boolean
    dataCriacao?: Date | string
    professores?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutDisciplinaInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutDisciplinaInput
  }

  export type DisciplinaCreateOrConnectWithoutFaltasInput = {
    where: DisciplinaWhereUniqueInput
    create: XOR<DisciplinaCreateWithoutFaltasInput, DisciplinaUncheckedCreateWithoutFaltasInput>
  }

  export type UsuarioCreateWithoutFaltasProfessorInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaCreateNestedManyWithoutUsuariosInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutFaltasProfessorInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasAluno?: FaltaUncheckedCreateNestedManyWithoutUsuariosInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutFaltasProfessorInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutFaltasProfessorInput, UsuarioUncheckedCreateWithoutFaltasProfessorInput>
  }

  export type UsuarioCreateWithoutFaltasAlunoInput = {
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turma?: TurmaCreateNestedOneWithoutAlunosInput
    matriculas?: MatriculaCreateNestedManyWithoutUsuariosInput
    notas?: NotaCreateNestedManyWithoutProfessorInput
    faltasProfessor?: FaltaCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaCreateNestedManyWithoutProfessorInput
    turmas?: TurmaCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioUncheckedCreateWithoutFaltasAlunoInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
    turmaId?: number | null
    matriculas?: MatriculaUncheckedCreateNestedManyWithoutUsuariosInput
    notas?: NotaUncheckedCreateNestedManyWithoutProfessorInput
    faltasProfessor?: FaltaUncheckedCreateNestedManyWithoutProfessorInput
    planosAula?: PlanoAulaUncheckedCreateNestedManyWithoutProfessorInput
    planejamentos?: PlanejamentoUncheckedCreateNestedManyWithoutProfessorInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedCreateNestedManyWithoutProfessorInput
    turmas?: TurmaUncheckedCreateNestedManyWithoutProfessorInput
  }

  export type UsuarioCreateOrConnectWithoutFaltasAlunoInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput>
  }

  export type AlunoUpsertWithoutFaltasInput = {
    update: XOR<AlunoUpdateWithoutFaltasInput, AlunoUncheckedUpdateWithoutFaltasInput>
    create: XOR<AlunoCreateWithoutFaltasInput, AlunoUncheckedCreateWithoutFaltasInput>
    where?: AlunoWhereInput
  }

  export type AlunoUpdateToOneWithWhereWithoutFaltasInput = {
    where?: AlunoWhereInput
    data: XOR<AlunoUpdateWithoutFaltasInput, AlunoUncheckedUpdateWithoutFaltasInput>
  }

  export type AlunoUpdateWithoutFaltasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUpdateManyWithoutAlunoNestedInput
    notas?: NotaUpdateManyWithoutAlunoNestedInput
  }

  export type AlunoUncheckedUpdateWithoutFaltasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    dataNascimento?: DateTimeFieldUpdateOperationsInput | Date | string
    genero?: EnumGeneroFieldUpdateOperationsInput | $Enums.Genero
    nif?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefone?: StringFieldUpdateOperationsInput | string
    endereco?: StringFieldUpdateOperationsInput | string
    nomePai?: StringFieldUpdateOperationsInput | string
    nomeMae?: StringFieldUpdateOperationsInput | string
    telefoneResponsavel?: StringFieldUpdateOperationsInput | string
    responsavel?: StringFieldUpdateOperationsInput | string
    contatoResponsavel?: StringFieldUpdateOperationsInput | string
    dataInscricao?: DateTimeFieldUpdateOperationsInput | Date | string
    numeroInscricao?: StringFieldUpdateOperationsInput | string
    statusInscricao?: EnumStatusInscricaoFieldUpdateOperationsInput | $Enums.StatusInscricao
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    matriculas?: MatriculaUncheckedUpdateManyWithoutAlunoNestedInput
    notas?: NotaUncheckedUpdateManyWithoutAlunoNestedInput
  }

  export type TurmaUpsertWithoutFaltasInput = {
    update: XOR<TurmaUpdateWithoutFaltasInput, TurmaUncheckedUpdateWithoutFaltasInput>
    create: XOR<TurmaCreateWithoutFaltasInput, TurmaUncheckedCreateWithoutFaltasInput>
    where?: TurmaWhereInput
  }

  export type TurmaUpdateToOneWithWhereWithoutFaltasInput = {
    where?: TurmaWhereInput
    data: XOR<TurmaUpdateWithoutFaltasInput, TurmaUncheckedUpdateWithoutFaltasInput>
  }

  export type TurmaUpdateWithoutFaltasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professor?: UsuarioUpdateOneRequiredWithoutTurmasNestedInput
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutFaltasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    professorId?: IntFieldUpdateOperationsInput | number
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type DisciplinaUpsertWithoutFaltasInput = {
    update: XOR<DisciplinaUpdateWithoutFaltasInput, DisciplinaUncheckedUpdateWithoutFaltasInput>
    create: XOR<DisciplinaCreateWithoutFaltasInput, DisciplinaUncheckedCreateWithoutFaltasInput>
    where?: DisciplinaWhereInput
  }

  export type DisciplinaUpdateToOneWithWhereWithoutFaltasInput = {
    where?: DisciplinaWhereInput
    data: XOR<DisciplinaUpdateWithoutFaltasInput, DisciplinaUncheckedUpdateWithoutFaltasInput>
  }

  export type DisciplinaUpdateWithoutFaltasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUpdateManyWithoutDisciplinaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutDisciplinaNestedInput
  }

  export type DisciplinaUncheckedUpdateWithoutFaltasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    cargaHoraria?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    professores?: ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutDisciplinaNestedInput
  }

  export type UsuarioUpsertWithoutFaltasProfessorInput = {
    update: XOR<UsuarioUpdateWithoutFaltasProfessorInput, UsuarioUncheckedUpdateWithoutFaltasProfessorInput>
    create: XOR<UsuarioCreateWithoutFaltasProfessorInput, UsuarioUncheckedCreateWithoutFaltasProfessorInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutFaltasProfessorInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutFaltasProfessorInput, UsuarioUncheckedUpdateWithoutFaltasProfessorInput>
  }

  export type UsuarioUpdateWithoutFaltasProfessorInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutFaltasProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUpsertWithWhereUniqueWithoutFaltasAlunoInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutFaltasAlunoInput, UsuarioUncheckedUpdateWithoutFaltasAlunoInput>
    create: XOR<UsuarioCreateWithoutFaltasAlunoInput, UsuarioUncheckedCreateWithoutFaltasAlunoInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutFaltasAlunoInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutFaltasAlunoInput, UsuarioUncheckedUpdateWithoutFaltasAlunoInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutFaltasAlunoInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutFaltasAlunoInput>
  }

  export type NotaCreateManyProfessorInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    observacao?: string | null
  }

  export type FaltaCreateManyProfessorInput = {
    id?: number
    alunoId: number
    turmaId: number
    disciplinaId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type PlanoAulaCreateManyProfessorInput = {
    id?: number
    planejamentoId: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
  }

  export type PlanejamentoCreateManyProfessorInput = {
    id?: number
    disciplinaId: number
    turmaId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
  }

  export type ProfessorDisciplinaCreateManyProfessorInput = {
    disciplinaId: number
    turmaId: number
    anoLetivo: number
  }

  export type TurmaCreateManyProfessorInput = {
    id?: number
    nome: string
    ano: number
    turno: $Enums.Turno
    capacidade: number
    ativo?: boolean
    dataCriacao?: Date | string
  }

  export type MatriculaUpdateWithoutUsuariosInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    aluno?: AlunoUpdateOneRequiredWithoutMatriculasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type MatriculaUncheckedUpdateManyWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotaUpdateWithoutProfessorInput = {
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    aluno?: AlunoUpdateOneRequiredWithoutNotasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutNotasNestedInput
  }

  export type NotaUncheckedUpdateWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NotaUncheckedUpdateManyWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FaltaUpdateWithoutUsuariosInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    aluno?: AlunoUpdateOneRequiredWithoutFaltasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutFaltasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutFaltasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput
  }

  export type FaltaUncheckedUpdateWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FaltaUncheckedUpdateManyWithoutUsuariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FaltaUpdateWithoutProfessorInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    aluno?: AlunoUpdateOneRequiredWithoutFaltasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutFaltasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutFaltasNestedInput
    usuarios?: UsuarioUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateManyWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PlanoAulaUpdateWithoutProfessorInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    planejamento?: PlanejamentoUpdateOneRequiredWithoutPlanosAulaNestedInput
  }

  export type PlanoAulaUncheckedUpdateWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    planejamentoId?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PlanoAulaUncheckedUpdateManyWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    planejamentoId?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PlanejamentoUpdateWithoutProfessorInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    disciplina?: DisciplinaUpdateOneRequiredWithoutPlanejamentosNestedInput
    turma?: TurmaUpdateOneRequiredWithoutPlanejamentosNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateManyWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProfessorDisciplinaUpdateWithoutProfessorInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    disciplina?: DisciplinaUpdateOneRequiredWithoutProfessoresNestedInput
    turma?: TurmaUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
  }

  export type ProfessorDisciplinaUncheckedUpdateWithoutProfessorInput = {
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorInput = {
    disciplinaId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type TurmaUpdateWithoutProfessorInput = {
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUpdateManyWithoutTurmaNestedInput
    notas?: NotaUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    alunos?: UsuarioUncheckedUpdateManyWithoutTurmaNestedInput
    matriculas?: MatriculaUncheckedUpdateManyWithoutTurmaNestedInput
    notas?: NotaUncheckedUpdateManyWithoutTurmaNestedInput
    faltas?: FaltaUncheckedUpdateManyWithoutTurmaNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutTurmaNestedInput
  }

  export type TurmaUncheckedUpdateManyWithoutProfessorInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    ano?: IntFieldUpdateOperationsInput | number
    turno?: EnumTurnoFieldUpdateOperationsInput | $Enums.Turno
    capacidade?: IntFieldUpdateOperationsInput | number
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioCreateManyTurmaInput = {
    id?: number
    nome: string
    email: string
    senha: string
    role: $Enums.UserRole
    ativo?: boolean
    dataCadastro?: Date | string
    avatar?: string | null
  }

  export type MatriculaCreateManyTurmaInput = {
    id?: number
    alunoId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
  }

  export type NotaCreateManyTurmaInput = {
    id?: number
    alunoId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type FaltaCreateManyTurmaInput = {
    id?: number
    alunoId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type ProfessorDisciplinaCreateManyTurmaInput = {
    professorId: number
    disciplinaId: number
    anoLetivo: number
  }

  export type PlanejamentoCreateManyTurmaInput = {
    id?: number
    disciplinaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
  }

  export type UsuarioUpdateWithoutTurmaInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MatriculaUpdateWithoutTurmaInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    aluno?: AlunoUpdateOneRequiredWithoutMatriculasNestedInput
    usuarios?: UsuarioUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    usuarios?: UsuarioUncheckedUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateManyWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotaUpdateWithoutTurmaInput = {
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    aluno?: AlunoUpdateOneRequiredWithoutNotasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutNotasNestedInput
  }

  export type NotaUncheckedUpdateWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NotaUncheckedUpdateManyWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FaltaUpdateWithoutTurmaInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    aluno?: AlunoUpdateOneRequiredWithoutFaltasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutFaltasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput
    usuarios?: UsuarioUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateManyWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProfessorDisciplinaUpdateWithoutTurmaInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    professor?: UsuarioUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutProfessoresNestedInput
  }

  export type ProfessorDisciplinaUncheckedUpdateWithoutTurmaInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutTurmaInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type PlanejamentoUpdateWithoutTurmaInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    disciplina?: DisciplinaUpdateOneRequiredWithoutPlanejamentosNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutPlanejamentosNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateManyWithoutTurmaInput = {
    id?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MatriculaCreateManyAlunoInput = {
    id?: number
    turmaId: number
    anoLetivo: number
    dataMatricula?: Date | string
    dataRenovacao?: Date | string | null
    statusMatricula?: $Enums.StatusMatricula
    numeroMatricula: string
    valorMensalidade: Decimal | DecimalJsLike | number | string
    desconto?: Decimal | DecimalJsLike | number | string | null
    formaPagamento: string
    observacao?: string | null
    ativo?: boolean
  }

  export type NotaCreateManyAlunoInput = {
    id?: number
    turmaId: number
    disciplina: string
    bimestre: number
    valor: Decimal | DecimalJsLike | number | string
    peso?: Decimal | DecimalJsLike | number | string | null
    dataLancamento?: Date | string
    professorId: number
    observacao?: string | null
  }

  export type FaltaCreateManyAlunoInput = {
    id?: number
    turmaId: number
    disciplinaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type MatriculaUpdateWithoutAlunoInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    turma?: TurmaUpdateOneRequiredWithoutMatriculasNestedInput
    usuarios?: UsuarioUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    usuarios?: UsuarioUncheckedUpdateManyWithoutMatriculasNestedInput
  }

  export type MatriculaUncheckedUpdateManyWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    dataMatricula?: DateTimeFieldUpdateOperationsInput | Date | string
    dataRenovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusMatricula?: EnumStatusMatriculaFieldUpdateOperationsInput | $Enums.StatusMatricula
    numeroMatricula?: StringFieldUpdateOperationsInput | string
    valorMensalidade?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    desconto?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    formaPagamento?: StringFieldUpdateOperationsInput | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotaUpdateWithoutAlunoInput = {
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneRequiredWithoutNotasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutNotasNestedInput
  }

  export type NotaUncheckedUpdateWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NotaUncheckedUpdateManyWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplina?: StringFieldUpdateOperationsInput | string
    bimestre?: IntFieldUpdateOperationsInput | number
    valor?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    peso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    dataLancamento?: DateTimeFieldUpdateOperationsInput | Date | string
    professorId?: IntFieldUpdateOperationsInput | number
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FaltaUpdateWithoutAlunoInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    turma?: TurmaUpdateOneRequiredWithoutFaltasNestedInput
    disciplina?: DisciplinaUpdateOneRequiredWithoutFaltasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput
    usuarios?: UsuarioUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateManyWithoutAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    disciplinaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsuarioUpdateWithoutMatriculasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutMatriculasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasAluno?: FaltaUncheckedUpdateManyWithoutUsuariosNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutMatriculasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ProfessorDisciplinaCreateManyDisciplinaInput = {
    professorId: number
    turmaId: number
    anoLetivo: number
  }

  export type PlanejamentoCreateManyDisciplinaInput = {
    id?: number
    turmaId: number
    professorId: number
    bimestre: number
    anoLetivo: number
    objetivos: string
    conteudos?: PlanejamentoCreateconteudosInput | string[]
    metodologia: string
    recursos?: PlanejamentoCreaterecursosInput | string[]
    avaliacao: string
    cronograma: JsonNullValueInput | InputJsonValue
    observacao?: string | null
    status?: $Enums.StatusPlanejamento
    dataCriacao?: Date | string
    dataPublicacao?: Date | string | null
    ultimaAtualizacao?: Date | string
  }

  export type FaltaCreateManyDisciplinaInput = {
    id?: number
    alunoId: number
    turmaId: number
    professorId: number
    data: Date | string
    justificada?: boolean
    justificativa?: string | null
    observacao?: string | null
    status?: $Enums.StatusFalta
    dataRegistro?: Date | string
    dataJustificativa?: Date | string | null
  }

  export type ProfessorDisciplinaUpdateWithoutDisciplinaInput = {
    anoLetivo?: IntFieldUpdateOperationsInput | number
    professor?: UsuarioUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutProfessorDisciplinasNestedInput
  }

  export type ProfessorDisciplinaUncheckedUpdateWithoutDisciplinaInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type ProfessorDisciplinaUncheckedUpdateManyWithoutDisciplinaInput = {
    professorId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
  }

  export type PlanejamentoUpdateWithoutDisciplinaInput = {
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    turma?: TurmaUpdateOneRequiredWithoutPlanejamentosNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutPlanejamentosNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateWithoutDisciplinaInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutPlanejamentoNestedInput
  }

  export type PlanejamentoUncheckedUpdateManyWithoutDisciplinaInput = {
    id?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    bimestre?: IntFieldUpdateOperationsInput | number
    anoLetivo?: IntFieldUpdateOperationsInput | number
    objetivos?: StringFieldUpdateOperationsInput | string
    conteudos?: PlanejamentoUpdateconteudosInput | string[]
    metodologia?: StringFieldUpdateOperationsInput | string
    recursos?: PlanejamentoUpdaterecursosInput | string[]
    avaliacao?: StringFieldUpdateOperationsInput | string
    cronograma?: JsonNullValueInput | InputJsonValue
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusPlanejamentoFieldUpdateOperationsInput | $Enums.StatusPlanejamento
    dataCriacao?: DateTimeFieldUpdateOperationsInput | Date | string
    dataPublicacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    ultimaAtualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FaltaUpdateWithoutDisciplinaInput = {
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    aluno?: AlunoUpdateOneRequiredWithoutFaltasNestedInput
    turma?: TurmaUpdateOneRequiredWithoutFaltasNestedInput
    professor?: UsuarioUpdateOneRequiredWithoutFaltasProfessorNestedInput
    usuarios?: UsuarioUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateWithoutDisciplinaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    usuarios?: UsuarioUncheckedUpdateManyWithoutFaltasAlunoNestedInput
  }

  export type FaltaUncheckedUpdateManyWithoutDisciplinaInput = {
    id?: IntFieldUpdateOperationsInput | number
    alunoId?: IntFieldUpdateOperationsInput | number
    turmaId?: IntFieldUpdateOperationsInput | number
    professorId?: IntFieldUpdateOperationsInput | number
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    justificada?: BoolFieldUpdateOperationsInput | boolean
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusFaltaFieldUpdateOperationsInput | $Enums.StatusFalta
    dataRegistro?: DateTimeFieldUpdateOperationsInput | Date | string
    dataJustificativa?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PlanoAulaCreateManyPlanejamentoInput = {
    id?: number
    titulo: string
    objetivo: string
    duracao: number
    materiais?: PlanoAulaCreatemateriaisInput | string[]
    desenvolvimento: string
    avaliacao: string
    data: Date | string
    observacao?: string | null
    professorId: number
  }

  export type PlanoAulaUpdateWithoutPlanejamentoInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    professor?: UsuarioUpdateOneRequiredWithoutPlanosAulaNestedInput
  }

  export type PlanoAulaUncheckedUpdateWithoutPlanejamentoInput = {
    id?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    professorId?: IntFieldUpdateOperationsInput | number
  }

  export type PlanoAulaUncheckedUpdateManyWithoutPlanejamentoInput = {
    id?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    objetivo?: StringFieldUpdateOperationsInput | string
    duracao?: IntFieldUpdateOperationsInput | number
    materiais?: PlanoAulaUpdatemateriaisInput | string[]
    desenvolvimento?: StringFieldUpdateOperationsInput | string
    avaliacao?: StringFieldUpdateOperationsInput | string
    data?: DateTimeFieldUpdateOperationsInput | Date | string
    observacao?: NullableStringFieldUpdateOperationsInput | string | null
    professorId?: IntFieldUpdateOperationsInput | number
  }

  export type UsuarioUpdateWithoutFaltasAlunoInput = {
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turma?: TurmaUpdateOneWithoutAlunosNestedInput
    matriculas?: MatriculaUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUpdateManyWithoutProfessorNestedInput
    faltasProfessor?: FaltaUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutFaltasAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
    matriculas?: MatriculaUncheckedUpdateManyWithoutUsuariosNestedInput
    notas?: NotaUncheckedUpdateManyWithoutProfessorNestedInput
    faltasProfessor?: FaltaUncheckedUpdateManyWithoutProfessorNestedInput
    planosAula?: PlanoAulaUncheckedUpdateManyWithoutProfessorNestedInput
    planejamentos?: PlanejamentoUncheckedUpdateManyWithoutProfessorNestedInput
    professorDisciplinas?: ProfessorDisciplinaUncheckedUpdateManyWithoutProfessorNestedInput
    turmas?: TurmaUncheckedUpdateManyWithoutProfessorNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutFaltasAlunoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    senha?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    ativo?: BoolFieldUpdateOperationsInput | boolean
    dataCadastro?: DateTimeFieldUpdateOperationsInput | Date | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    turmaId?: NullableIntFieldUpdateOperationsInput | number | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}