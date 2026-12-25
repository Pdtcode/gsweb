
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Drop
 * 
 */
export type Drop = $Result.DefaultSelection<Prisma.$DropPayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model OrderItem
 * 
 */
export type OrderItem = $Result.DefaultSelection<Prisma.$OrderItemPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model ProductVariant
 * 
 */
export type ProductVariant = $Result.DefaultSelection<Prisma.$ProductVariantPayload>
/**
 * Model StockHold
 * 
 */
export type StockHold = $Result.DefaultSelection<Prisma.$StockHoldPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model WebhookLog
 * 
 */
export type WebhookLog = $Result.DefaultSelection<Prisma.$WebhookLogPayload>
/**
 * Model ProductArchive
 * 
 */
export type ProductArchive = $Result.DefaultSelection<Prisma.$ProductArchivePayload>
/**
 * Model PosLoginGuard
 * Failed POS PIN tries, counted in the database so the limit holds across
 * every server (lib/pos/login-guard.ts). Key: "address:<ip>" or "everyone".
 */
export type PosLoginGuard = $Result.DefaultSelection<Prisma.$PosLoginGuardPayload>
/**
 * Model PosPasskey
 * A device's passkey for POS sign-in (lib/pos/passkeys.ts). Only the public
 * key is stored. personKey is "owner" or "staff-<Studio key>".
 */
export type PosPasskey = $Result.DefaultSelection<Prisma.$PosPasskeyPayload>
/**
 * Model PosPasskeyInvite
 * A one-time invite to add a passkey, made by the owner (POS Admin) or from
 * the Studio (owner recovery). Only a SHA-256 of the link's code is stored.
 */
export type PosPasskeyInvite = $Result.DefaultSelection<Prisma.$PosPasskeyInvitePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const OrderStatus: {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED'
};

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

}

export type OrderStatus = $Enums.OrderStatus

export const OrderStatus: typeof $Enums.OrderStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Drops
 * const drops = await prisma.drop.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Drops
   * const drops = await prisma.drop.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.drop`: Exposes CRUD operations for the **Drop** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Drops
    * const drops = await prisma.drop.findMany()
    * ```
    */
  get drop(): Prisma.DropDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderItem`: Exposes CRUD operations for the **OrderItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderItems
    * const orderItems = await prisma.orderItem.findMany()
    * ```
    */
  get orderItem(): Prisma.OrderItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productVariant`: Exposes CRUD operations for the **ProductVariant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductVariants
    * const productVariants = await prisma.productVariant.findMany()
    * ```
    */
  get productVariant(): Prisma.ProductVariantDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.stockHold`: Exposes CRUD operations for the **StockHold** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StockHolds
    * const stockHolds = await prisma.stockHold.findMany()
    * ```
    */
  get stockHold(): Prisma.StockHoldDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.webhookLog`: Exposes CRUD operations for the **WebhookLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WebhookLogs
    * const webhookLogs = await prisma.webhookLog.findMany()
    * ```
    */
  get webhookLog(): Prisma.WebhookLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productArchive`: Exposes CRUD operations for the **ProductArchive** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductArchives
    * const productArchives = await prisma.productArchive.findMany()
    * ```
    */
  get productArchive(): Prisma.ProductArchiveDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.posLoginGuard`: Exposes CRUD operations for the **PosLoginGuard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PosLoginGuards
    * const posLoginGuards = await prisma.posLoginGuard.findMany()
    * ```
    */
  get posLoginGuard(): Prisma.PosLoginGuardDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.posPasskey`: Exposes CRUD operations for the **PosPasskey** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PosPasskeys
    * const posPasskeys = await prisma.posPasskey.findMany()
    * ```
    */
  get posPasskey(): Prisma.PosPasskeyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.posPasskeyInvite`: Exposes CRUD operations for the **PosPasskeyInvite** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PosPasskeyInvites
    * const posPasskeyInvites = await prisma.posPasskeyInvite.findMany()
    * ```
    */
  get posPasskeyInvite(): Prisma.PosPasskeyInviteDelegate<ExtArgs, ClientOptions>;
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
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 6.9.0
   * Query Engine version: 81e4af48011447c3cc503a190e86995b66d2a28e
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    Drop: 'Drop',
    Order: 'Order',
    OrderItem: 'OrderItem',
    Product: 'Product',
    ProductVariant: 'ProductVariant',
    StockHold: 'StockHold',
    User: 'User',
    WebhookLog: 'WebhookLog',
    ProductArchive: 'ProductArchive',
    PosLoginGuard: 'PosLoginGuard',
    PosPasskey: 'PosPasskey',
    PosPasskeyInvite: 'PosPasskeyInvite'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "drop" | "order" | "orderItem" | "product" | "productVariant" | "stockHold" | "user" | "webhookLog" | "productArchive" | "posLoginGuard" | "posPasskey" | "posPasskeyInvite"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Drop: {
        payload: Prisma.$DropPayload<ExtArgs>
        fields: Prisma.DropFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DropFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DropFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          findFirst: {
            args: Prisma.DropFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DropFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          findMany: {
            args: Prisma.DropFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>[]
          }
          create: {
            args: Prisma.DropCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          createMany: {
            args: Prisma.DropCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DropCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>[]
          }
          delete: {
            args: Prisma.DropDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          update: {
            args: Prisma.DropUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          deleteMany: {
            args: Prisma.DropDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DropUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DropUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>[]
          }
          upsert: {
            args: Prisma.DropUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DropPayload>
          }
          aggregate: {
            args: Prisma.DropAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDrop>
          }
          groupBy: {
            args: Prisma.DropGroupByArgs<ExtArgs>
            result: $Utils.Optional<DropGroupByOutputType>[]
          }
          count: {
            args: Prisma.DropCountArgs<ExtArgs>
            result: $Utils.Optional<DropCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      OrderItem: {
        payload: Prisma.$OrderItemPayload<ExtArgs>
        fields: Prisma.OrderItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findFirst: {
            args: Prisma.OrderItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findMany: {
            args: Prisma.OrderItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          create: {
            args: Prisma.OrderItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          createMany: {
            args: Prisma.OrderItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          delete: {
            args: Prisma.OrderItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          update: {
            args: Prisma.OrderItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          deleteMany: {
            args: Prisma.OrderItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          upsert: {
            args: Prisma.OrderItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          aggregate: {
            args: Prisma.OrderItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderItem>
          }
          groupBy: {
            args: Prisma.OrderItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderItemCountArgs<ExtArgs>
            result: $Utils.Optional<OrderItemCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      ProductVariant: {
        payload: Prisma.$ProductVariantPayload<ExtArgs>
        fields: Prisma.ProductVariantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductVariantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductVariantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          findFirst: {
            args: Prisma.ProductVariantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductVariantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          findMany: {
            args: Prisma.ProductVariantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          create: {
            args: Prisma.ProductVariantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          createMany: {
            args: Prisma.ProductVariantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductVariantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          delete: {
            args: Prisma.ProductVariantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          update: {
            args: Prisma.ProductVariantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          deleteMany: {
            args: Prisma.ProductVariantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductVariantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductVariantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>[]
          }
          upsert: {
            args: Prisma.ProductVariantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductVariantPayload>
          }
          aggregate: {
            args: Prisma.ProductVariantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductVariant>
          }
          groupBy: {
            args: Prisma.ProductVariantGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductVariantGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductVariantCountArgs<ExtArgs>
            result: $Utils.Optional<ProductVariantCountAggregateOutputType> | number
          }
        }
      }
      StockHold: {
        payload: Prisma.$StockHoldPayload<ExtArgs>
        fields: Prisma.StockHoldFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StockHoldFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StockHoldFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          findFirst: {
            args: Prisma.StockHoldFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StockHoldFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          findMany: {
            args: Prisma.StockHoldFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>[]
          }
          create: {
            args: Prisma.StockHoldCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          createMany: {
            args: Prisma.StockHoldCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StockHoldCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>[]
          }
          delete: {
            args: Prisma.StockHoldDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          update: {
            args: Prisma.StockHoldUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          deleteMany: {
            args: Prisma.StockHoldDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StockHoldUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StockHoldUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>[]
          }
          upsert: {
            args: Prisma.StockHoldUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StockHoldPayload>
          }
          aggregate: {
            args: Prisma.StockHoldAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStockHold>
          }
          groupBy: {
            args: Prisma.StockHoldGroupByArgs<ExtArgs>
            result: $Utils.Optional<StockHoldGroupByOutputType>[]
          }
          count: {
            args: Prisma.StockHoldCountArgs<ExtArgs>
            result: $Utils.Optional<StockHoldCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      WebhookLog: {
        payload: Prisma.$WebhookLogPayload<ExtArgs>
        fields: Prisma.WebhookLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebhookLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebhookLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          findFirst: {
            args: Prisma.WebhookLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebhookLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          findMany: {
            args: Prisma.WebhookLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>[]
          }
          create: {
            args: Prisma.WebhookLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          createMany: {
            args: Prisma.WebhookLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebhookLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>[]
          }
          delete: {
            args: Prisma.WebhookLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          update: {
            args: Prisma.WebhookLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          deleteMany: {
            args: Prisma.WebhookLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebhookLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebhookLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>[]
          }
          upsert: {
            args: Prisma.WebhookLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookLogPayload>
          }
          aggregate: {
            args: Prisma.WebhookLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebhookLog>
          }
          groupBy: {
            args: Prisma.WebhookLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebhookLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebhookLogCountArgs<ExtArgs>
            result: $Utils.Optional<WebhookLogCountAggregateOutputType> | number
          }
        }
      }
      ProductArchive: {
        payload: Prisma.$ProductArchivePayload<ExtArgs>
        fields: Prisma.ProductArchiveFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductArchiveFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductArchiveFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          findFirst: {
            args: Prisma.ProductArchiveFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductArchiveFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          findMany: {
            args: Prisma.ProductArchiveFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>[]
          }
          create: {
            args: Prisma.ProductArchiveCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          createMany: {
            args: Prisma.ProductArchiveCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductArchiveCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>[]
          }
          delete: {
            args: Prisma.ProductArchiveDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          update: {
            args: Prisma.ProductArchiveUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          deleteMany: {
            args: Prisma.ProductArchiveDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductArchiveUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductArchiveUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>[]
          }
          upsert: {
            args: Prisma.ProductArchiveUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductArchivePayload>
          }
          aggregate: {
            args: Prisma.ProductArchiveAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductArchive>
          }
          groupBy: {
            args: Prisma.ProductArchiveGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductArchiveGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductArchiveCountArgs<ExtArgs>
            result: $Utils.Optional<ProductArchiveCountAggregateOutputType> | number
          }
        }
      }
      PosLoginGuard: {
        payload: Prisma.$PosLoginGuardPayload<ExtArgs>
        fields: Prisma.PosLoginGuardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PosLoginGuardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PosLoginGuardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          findFirst: {
            args: Prisma.PosLoginGuardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PosLoginGuardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          findMany: {
            args: Prisma.PosLoginGuardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>[]
          }
          create: {
            args: Prisma.PosLoginGuardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          createMany: {
            args: Prisma.PosLoginGuardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PosLoginGuardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>[]
          }
          delete: {
            args: Prisma.PosLoginGuardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          update: {
            args: Prisma.PosLoginGuardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          deleteMany: {
            args: Prisma.PosLoginGuardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PosLoginGuardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PosLoginGuardUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>[]
          }
          upsert: {
            args: Prisma.PosLoginGuardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosLoginGuardPayload>
          }
          aggregate: {
            args: Prisma.PosLoginGuardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePosLoginGuard>
          }
          groupBy: {
            args: Prisma.PosLoginGuardGroupByArgs<ExtArgs>
            result: $Utils.Optional<PosLoginGuardGroupByOutputType>[]
          }
          count: {
            args: Prisma.PosLoginGuardCountArgs<ExtArgs>
            result: $Utils.Optional<PosLoginGuardCountAggregateOutputType> | number
          }
        }
      }
      PosPasskey: {
        payload: Prisma.$PosPasskeyPayload<ExtArgs>
        fields: Prisma.PosPasskeyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PosPasskeyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PosPasskeyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          findFirst: {
            args: Prisma.PosPasskeyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PosPasskeyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          findMany: {
            args: Prisma.PosPasskeyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>[]
          }
          create: {
            args: Prisma.PosPasskeyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          createMany: {
            args: Prisma.PosPasskeyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PosPasskeyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>[]
          }
          delete: {
            args: Prisma.PosPasskeyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          update: {
            args: Prisma.PosPasskeyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          deleteMany: {
            args: Prisma.PosPasskeyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PosPasskeyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PosPasskeyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>[]
          }
          upsert: {
            args: Prisma.PosPasskeyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyPayload>
          }
          aggregate: {
            args: Prisma.PosPasskeyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePosPasskey>
          }
          groupBy: {
            args: Prisma.PosPasskeyGroupByArgs<ExtArgs>
            result: $Utils.Optional<PosPasskeyGroupByOutputType>[]
          }
          count: {
            args: Prisma.PosPasskeyCountArgs<ExtArgs>
            result: $Utils.Optional<PosPasskeyCountAggregateOutputType> | number
          }
        }
      }
      PosPasskeyInvite: {
        payload: Prisma.$PosPasskeyInvitePayload<ExtArgs>
        fields: Prisma.PosPasskeyInviteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PosPasskeyInviteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PosPasskeyInviteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          findFirst: {
            args: Prisma.PosPasskeyInviteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PosPasskeyInviteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          findMany: {
            args: Prisma.PosPasskeyInviteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>[]
          }
          create: {
            args: Prisma.PosPasskeyInviteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          createMany: {
            args: Prisma.PosPasskeyInviteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PosPasskeyInviteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>[]
          }
          delete: {
            args: Prisma.PosPasskeyInviteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          update: {
            args: Prisma.PosPasskeyInviteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          deleteMany: {
            args: Prisma.PosPasskeyInviteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PosPasskeyInviteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PosPasskeyInviteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>[]
          }
          upsert: {
            args: Prisma.PosPasskeyInviteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PosPasskeyInvitePayload>
          }
          aggregate: {
            args: Prisma.PosPasskeyInviteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePosPasskeyInvite>
          }
          groupBy: {
            args: Prisma.PosPasskeyInviteGroupByArgs<ExtArgs>
            result: $Utils.Optional<PosPasskeyInviteGroupByOutputType>[]
          }
          count: {
            args: Prisma.PosPasskeyInviteCountArgs<ExtArgs>
            result: $Utils.Optional<PosPasskeyInviteCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
  }
  export type GlobalOmitConfig = {
    drop?: DropOmit
    order?: OrderOmit
    orderItem?: OrderItemOmit
    product?: ProductOmit
    productVariant?: ProductVariantOmit
    stockHold?: StockHoldOmit
    user?: UserOmit
    webhookLog?: WebhookLogOmit
    productArchive?: ProductArchiveOmit
    posLoginGuard?: PosLoginGuardOmit
    posPasskey?: PosPasskeyOmit
    posPasskeyInvite?: PosPasskeyInviteOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type DropCountOutputType
   */

  export type DropCountOutputType = {
    Product: number
  }

  export type DropCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | DropCountOutputTypeCountProductArgs
  }

  // Custom InputTypes
  /**
   * DropCountOutputType without action
   */
  export type DropCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DropCountOutputType
     */
    select?: DropCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DropCountOutputType without action
   */
  export type DropCountOutputTypeCountProductArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
  }


  /**
   * Count Type OrderCountOutputType
   */

  export type OrderCountOutputType = {
    OrderItem: number
    WebhookLog: number
    StockHold: number
  }

  export type OrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    OrderItem?: boolean | OrderCountOutputTypeCountOrderItemArgs
    WebhookLog?: boolean | OrderCountOutputTypeCountWebhookLogArgs
    StockHold?: boolean | OrderCountOutputTypeCountStockHoldArgs
  }

  // Custom InputTypes
  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderCountOutputType
     */
    select?: OrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountOrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountWebhookLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookLogWhereInput
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountStockHoldArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockHoldWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    OrderItem: number
    ProductVariant: number
    ProductArchive: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    OrderItem?: boolean | ProductCountOutputTypeCountOrderItemArgs
    ProductVariant?: boolean | ProductCountOutputTypeCountProductVariantArgs
    ProductArchive?: boolean | ProductCountOutputTypeCountProductArchiveArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountOrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountProductVariantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductVariantWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountProductArchiveArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductArchiveWhereInput
  }


  /**
   * Count Type ProductVariantCountOutputType
   */

  export type ProductVariantCountOutputType = {
    OrderItem: number
    StockHold: number
  }

  export type ProductVariantCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    OrderItem?: boolean | ProductVariantCountOutputTypeCountOrderItemArgs
    StockHold?: boolean | ProductVariantCountOutputTypeCountStockHoldArgs
  }

  // Custom InputTypes
  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariantCountOutputType
     */
    select?: ProductVariantCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountOrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }

  /**
   * ProductVariantCountOutputType without action
   */
  export type ProductVariantCountOutputTypeCountStockHoldArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockHoldWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    Order: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | UserCountOutputTypeCountOrderArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Drop
   */

  export type AggregateDrop = {
    _count: DropCountAggregateOutputType | null
    _min: DropMinAggregateOutputType | null
    _max: DropMaxAggregateOutputType | null
  }

  export type DropMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DropMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    startDate: Date | null
    endDate: Date | null
    isActive: boolean | null
    password: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DropCountAggregateOutputType = {
    id: number
    name: number
    description: number
    startDate: number
    endDate: number
    isActive: number
    password: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DropMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    startDate?: true
    endDate?: true
    isActive?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DropMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    startDate?: true
    endDate?: true
    isActive?: true
    password?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DropCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    startDate?: true
    endDate?: true
    isActive?: true
    password?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DropAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Drop to aggregate.
     */
    where?: DropWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drops to fetch.
     */
    orderBy?: DropOrderByWithRelationInput | DropOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DropWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Drops
    **/
    _count?: true | DropCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DropMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DropMaxAggregateInputType
  }

  export type GetDropAggregateType<T extends DropAggregateArgs> = {
        [P in keyof T & keyof AggregateDrop]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDrop[P]>
      : GetScalarType<T[P], AggregateDrop[P]>
  }




  export type DropGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DropWhereInput
    orderBy?: DropOrderByWithAggregationInput | DropOrderByWithAggregationInput[]
    by: DropScalarFieldEnum[] | DropScalarFieldEnum
    having?: DropScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DropCountAggregateInputType | true
    _min?: DropMinAggregateInputType
    _max?: DropMaxAggregateInputType
  }

  export type DropGroupByOutputType = {
    id: string
    name: string
    description: string | null
    startDate: Date
    endDate: Date | null
    isActive: boolean
    password: string | null
    createdAt: Date
    updatedAt: Date
    _count: DropCountAggregateOutputType | null
    _min: DropMinAggregateOutputType | null
    _max: DropMaxAggregateOutputType | null
  }

  type GetDropGroupByPayload<T extends DropGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DropGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DropGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DropGroupByOutputType[P]>
            : GetScalarType<T[P], DropGroupByOutputType[P]>
        }
      >
    >


  export type DropSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Product?: boolean | Drop$ProductArgs<ExtArgs>
    _count?: boolean | DropCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["drop"]>

  export type DropSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["drop"]>

  export type DropSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["drop"]>

  export type DropSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    startDate?: boolean
    endDate?: boolean
    isActive?: boolean
    password?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DropOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "startDate" | "endDate" | "isActive" | "password" | "createdAt" | "updatedAt", ExtArgs["result"]["drop"]>
  export type DropInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | Drop$ProductArgs<ExtArgs>
    _count?: boolean | DropCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DropIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type DropIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DropPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Drop"
    objects: {
      Product: Prisma.$ProductPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      startDate: Date
      endDate: Date | null
      isActive: boolean
      password: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["drop"]>
    composites: {}
  }

  type DropGetPayload<S extends boolean | null | undefined | DropDefaultArgs> = $Result.GetResult<Prisma.$DropPayload, S>

  type DropCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DropFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DropCountAggregateInputType | true
    }

  export interface DropDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Drop'], meta: { name: 'Drop' } }
    /**
     * Find zero or one Drop that matches the filter.
     * @param {DropFindUniqueArgs} args - Arguments to find a Drop
     * @example
     * // Get one Drop
     * const drop = await prisma.drop.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DropFindUniqueArgs>(args: SelectSubset<T, DropFindUniqueArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Drop that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DropFindUniqueOrThrowArgs} args - Arguments to find a Drop
     * @example
     * // Get one Drop
     * const drop = await prisma.drop.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DropFindUniqueOrThrowArgs>(args: SelectSubset<T, DropFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Drop that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropFindFirstArgs} args - Arguments to find a Drop
     * @example
     * // Get one Drop
     * const drop = await prisma.drop.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DropFindFirstArgs>(args?: SelectSubset<T, DropFindFirstArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Drop that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropFindFirstOrThrowArgs} args - Arguments to find a Drop
     * @example
     * // Get one Drop
     * const drop = await prisma.drop.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DropFindFirstOrThrowArgs>(args?: SelectSubset<T, DropFindFirstOrThrowArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Drops that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Drops
     * const drops = await prisma.drop.findMany()
     * 
     * // Get first 10 Drops
     * const drops = await prisma.drop.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dropWithIdOnly = await prisma.drop.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DropFindManyArgs>(args?: SelectSubset<T, DropFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Drop.
     * @param {DropCreateArgs} args - Arguments to create a Drop.
     * @example
     * // Create one Drop
     * const Drop = await prisma.drop.create({
     *   data: {
     *     // ... data to create a Drop
     *   }
     * })
     * 
     */
    create<T extends DropCreateArgs>(args: SelectSubset<T, DropCreateArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Drops.
     * @param {DropCreateManyArgs} args - Arguments to create many Drops.
     * @example
     * // Create many Drops
     * const drop = await prisma.drop.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DropCreateManyArgs>(args?: SelectSubset<T, DropCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Drops and returns the data saved in the database.
     * @param {DropCreateManyAndReturnArgs} args - Arguments to create many Drops.
     * @example
     * // Create many Drops
     * const drop = await prisma.drop.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Drops and only return the `id`
     * const dropWithIdOnly = await prisma.drop.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DropCreateManyAndReturnArgs>(args?: SelectSubset<T, DropCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Drop.
     * @param {DropDeleteArgs} args - Arguments to delete one Drop.
     * @example
     * // Delete one Drop
     * const Drop = await prisma.drop.delete({
     *   where: {
     *     // ... filter to delete one Drop
     *   }
     * })
     * 
     */
    delete<T extends DropDeleteArgs>(args: SelectSubset<T, DropDeleteArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Drop.
     * @param {DropUpdateArgs} args - Arguments to update one Drop.
     * @example
     * // Update one Drop
     * const drop = await prisma.drop.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DropUpdateArgs>(args: SelectSubset<T, DropUpdateArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Drops.
     * @param {DropDeleteManyArgs} args - Arguments to filter Drops to delete.
     * @example
     * // Delete a few Drops
     * const { count } = await prisma.drop.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DropDeleteManyArgs>(args?: SelectSubset<T, DropDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drops.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Drops
     * const drop = await prisma.drop.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DropUpdateManyArgs>(args: SelectSubset<T, DropUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drops and returns the data updated in the database.
     * @param {DropUpdateManyAndReturnArgs} args - Arguments to update many Drops.
     * @example
     * // Update many Drops
     * const drop = await prisma.drop.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Drops and only return the `id`
     * const dropWithIdOnly = await prisma.drop.updateManyAndReturn({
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
    updateManyAndReturn<T extends DropUpdateManyAndReturnArgs>(args: SelectSubset<T, DropUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Drop.
     * @param {DropUpsertArgs} args - Arguments to update or create a Drop.
     * @example
     * // Update or create a Drop
     * const drop = await prisma.drop.upsert({
     *   create: {
     *     // ... data to create a Drop
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Drop we want to update
     *   }
     * })
     */
    upsert<T extends DropUpsertArgs>(args: SelectSubset<T, DropUpsertArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Drops.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropCountArgs} args - Arguments to filter Drops to count.
     * @example
     * // Count the number of Drops
     * const count = await prisma.drop.count({
     *   where: {
     *     // ... the filter for the Drops we want to count
     *   }
     * })
    **/
    count<T extends DropCountArgs>(
      args?: Subset<T, DropCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DropCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Drop.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DropAggregateArgs>(args: Subset<T, DropAggregateArgs>): Prisma.PrismaPromise<GetDropAggregateType<T>>

    /**
     * Group by Drop.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DropGroupByArgs} args - Group by arguments.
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
      T extends DropGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DropGroupByArgs['orderBy'] }
        : { orderBy?: DropGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DropGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDropGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Drop model
   */
  readonly fields: DropFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Drop.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DropClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Product<T extends Drop$ProductArgs<ExtArgs> = {}>(args?: Subset<T, Drop$ProductArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Drop model
   */
  interface DropFieldRefs {
    readonly id: FieldRef<"Drop", 'String'>
    readonly name: FieldRef<"Drop", 'String'>
    readonly description: FieldRef<"Drop", 'String'>
    readonly startDate: FieldRef<"Drop", 'DateTime'>
    readonly endDate: FieldRef<"Drop", 'DateTime'>
    readonly isActive: FieldRef<"Drop", 'Boolean'>
    readonly password: FieldRef<"Drop", 'String'>
    readonly createdAt: FieldRef<"Drop", 'DateTime'>
    readonly updatedAt: FieldRef<"Drop", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Drop findUnique
   */
  export type DropFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter, which Drop to fetch.
     */
    where: DropWhereUniqueInput
  }

  /**
   * Drop findUniqueOrThrow
   */
  export type DropFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter, which Drop to fetch.
     */
    where: DropWhereUniqueInput
  }

  /**
   * Drop findFirst
   */
  export type DropFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter, which Drop to fetch.
     */
    where?: DropWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drops to fetch.
     */
    orderBy?: DropOrderByWithRelationInput | DropOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drops.
     */
    cursor?: DropWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drops.
     */
    distinct?: DropScalarFieldEnum | DropScalarFieldEnum[]
  }

  /**
   * Drop findFirstOrThrow
   */
  export type DropFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter, which Drop to fetch.
     */
    where?: DropWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drops to fetch.
     */
    orderBy?: DropOrderByWithRelationInput | DropOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drops.
     */
    cursor?: DropWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drops.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drops.
     */
    distinct?: DropScalarFieldEnum | DropScalarFieldEnum[]
  }

  /**
   * Drop findMany
   */
  export type DropFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter, which Drops to fetch.
     */
    where?: DropWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drops to fetch.
     */
    orderBy?: DropOrderByWithRelationInput | DropOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Drops.
     */
    cursor?: DropWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drops from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drops.
     */
    skip?: number
    distinct?: DropScalarFieldEnum | DropScalarFieldEnum[]
  }

  /**
   * Drop create
   */
  export type DropCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * The data needed to create a Drop.
     */
    data: XOR<DropCreateInput, DropUncheckedCreateInput>
  }

  /**
   * Drop createMany
   */
  export type DropCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Drops.
     */
    data: DropCreateManyInput | DropCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Drop createManyAndReturn
   */
  export type DropCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * The data used to create many Drops.
     */
    data: DropCreateManyInput | DropCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Drop update
   */
  export type DropUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * The data needed to update a Drop.
     */
    data: XOR<DropUpdateInput, DropUncheckedUpdateInput>
    /**
     * Choose, which Drop to update.
     */
    where: DropWhereUniqueInput
  }

  /**
   * Drop updateMany
   */
  export type DropUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Drops.
     */
    data: XOR<DropUpdateManyMutationInput, DropUncheckedUpdateManyInput>
    /**
     * Filter which Drops to update
     */
    where?: DropWhereInput
    /**
     * Limit how many Drops to update.
     */
    limit?: number
  }

  /**
   * Drop updateManyAndReturn
   */
  export type DropUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * The data used to update Drops.
     */
    data: XOR<DropUpdateManyMutationInput, DropUncheckedUpdateManyInput>
    /**
     * Filter which Drops to update
     */
    where?: DropWhereInput
    /**
     * Limit how many Drops to update.
     */
    limit?: number
  }

  /**
   * Drop upsert
   */
  export type DropUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * The filter to search for the Drop to update in case it exists.
     */
    where: DropWhereUniqueInput
    /**
     * In case the Drop found by the `where` argument doesn't exist, create a new Drop with this data.
     */
    create: XOR<DropCreateInput, DropUncheckedCreateInput>
    /**
     * In case the Drop was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DropUpdateInput, DropUncheckedUpdateInput>
  }

  /**
   * Drop delete
   */
  export type DropDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    /**
     * Filter which Drop to delete.
     */
    where: DropWhereUniqueInput
  }

  /**
   * Drop deleteMany
   */
  export type DropDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Drops to delete
     */
    where?: DropWhereInput
    /**
     * Limit how many Drops to delete.
     */
    limit?: number
  }

  /**
   * Drop.Product
   */
  export type Drop$ProductArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    cursor?: ProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Drop without action
   */
  export type DropDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    total: Decimal | null
    campaignDiscount: Decimal | null
    platformFeeAmount: Decimal | null
  }

  export type OrderSumAggregateOutputType = {
    total: Decimal | null
    campaignDiscount: Decimal | null
    platformFeeAmount: Decimal | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    userId: string | null
    status: $Enums.OrderStatus | null
    total: Decimal | null
    campaignDiscount: Decimal | null
    campaignName: string | null
    platformFeeAmount: Decimal | null
    connectedAccountId: string | null
    stripePaymentIntentId: string | null
    shippingFirstName: string | null
    shippingLastName: string | null
    shippingEmail: string | null
    shippingPhone: string | null
    shippingAddress: string | null
    shippingCity: string | null
    shippingState: string | null
    shippingZipCode: string | null
    shippingCountry: string | null
    deliveryMethod: string | null
    pickupLocationId: string | null
    pickupLocationName: string | null
    shippingApartment: string | null
    channel: string | null
    paymentMethod: string | null
    stripeTransferId: string | null
    refundedAt: Date | null
    stripeRefundId: string | null
    stripeCheckoutSessionId: string | null
    posSoldBy: string | null
    posReaderId: string | null
    posReaderPaymentIntentId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    archivedAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    userId: string | null
    status: $Enums.OrderStatus | null
    total: Decimal | null
    campaignDiscount: Decimal | null
    campaignName: string | null
    platformFeeAmount: Decimal | null
    connectedAccountId: string | null
    stripePaymentIntentId: string | null
    shippingFirstName: string | null
    shippingLastName: string | null
    shippingEmail: string | null
    shippingPhone: string | null
    shippingAddress: string | null
    shippingCity: string | null
    shippingState: string | null
    shippingZipCode: string | null
    shippingCountry: string | null
    deliveryMethod: string | null
    pickupLocationId: string | null
    pickupLocationName: string | null
    shippingApartment: string | null
    channel: string | null
    paymentMethod: string | null
    stripeTransferId: string | null
    refundedAt: Date | null
    stripeRefundId: string | null
    stripeCheckoutSessionId: string | null
    posSoldBy: string | null
    posReaderId: string | null
    posReaderPaymentIntentId: string | null
    createdAt: Date | null
    updatedAt: Date | null
    archivedAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    orderNumber: number
    userId: number
    status: number
    total: number
    campaignDiscount: number
    campaignName: number
    platformFeeAmount: number
    connectedAccountId: number
    stripePaymentIntentId: number
    shippingFirstName: number
    shippingLastName: number
    shippingEmail: number
    shippingPhone: number
    shippingAddress: number
    shippingCity: number
    shippingState: number
    shippingZipCode: number
    shippingCountry: number
    deliveryMethod: number
    pickupLocationId: number
    pickupLocationName: number
    shippingApartment: number
    channel: number
    paymentMethod: number
    stripeTransferId: number
    refundedAt: number
    stripeRefundId: number
    stripeCheckoutSessionId: number
    posSoldBy: number
    posReaderId: number
    posReaderPaymentIntentId: number
    createdAt: number
    updatedAt: number
    archivedAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    total?: true
    campaignDiscount?: true
    platformFeeAmount?: true
  }

  export type OrderSumAggregateInputType = {
    total?: true
    campaignDiscount?: true
    platformFeeAmount?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    orderNumber?: true
    userId?: true
    status?: true
    total?: true
    campaignDiscount?: true
    campaignName?: true
    platformFeeAmount?: true
    connectedAccountId?: true
    stripePaymentIntentId?: true
    shippingFirstName?: true
    shippingLastName?: true
    shippingEmail?: true
    shippingPhone?: true
    shippingAddress?: true
    shippingCity?: true
    shippingState?: true
    shippingZipCode?: true
    shippingCountry?: true
    deliveryMethod?: true
    pickupLocationId?: true
    pickupLocationName?: true
    shippingApartment?: true
    channel?: true
    paymentMethod?: true
    stripeTransferId?: true
    refundedAt?: true
    stripeRefundId?: true
    stripeCheckoutSessionId?: true
    posSoldBy?: true
    posReaderId?: true
    posReaderPaymentIntentId?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    orderNumber?: true
    userId?: true
    status?: true
    total?: true
    campaignDiscount?: true
    campaignName?: true
    platformFeeAmount?: true
    connectedAccountId?: true
    stripePaymentIntentId?: true
    shippingFirstName?: true
    shippingLastName?: true
    shippingEmail?: true
    shippingPhone?: true
    shippingAddress?: true
    shippingCity?: true
    shippingState?: true
    shippingZipCode?: true
    shippingCountry?: true
    deliveryMethod?: true
    pickupLocationId?: true
    pickupLocationName?: true
    shippingApartment?: true
    channel?: true
    paymentMethod?: true
    stripeTransferId?: true
    refundedAt?: true
    stripeRefundId?: true
    stripeCheckoutSessionId?: true
    posSoldBy?: true
    posReaderId?: true
    posReaderPaymentIntentId?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    orderNumber?: true
    userId?: true
    status?: true
    total?: true
    campaignDiscount?: true
    campaignName?: true
    platformFeeAmount?: true
    connectedAccountId?: true
    stripePaymentIntentId?: true
    shippingFirstName?: true
    shippingLastName?: true
    shippingEmail?: true
    shippingPhone?: true
    shippingAddress?: true
    shippingCity?: true
    shippingState?: true
    shippingZipCode?: true
    shippingCountry?: true
    deliveryMethod?: true
    pickupLocationId?: true
    pickupLocationName?: true
    shippingApartment?: true
    channel?: true
    paymentMethod?: true
    stripeTransferId?: true
    refundedAt?: true
    stripeRefundId?: true
    stripeCheckoutSessionId?: true
    posSoldBy?: true
    posReaderId?: true
    posReaderPaymentIntentId?: true
    createdAt?: true
    updatedAt?: true
    archivedAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    orderNumber: string
    userId: string
    status: $Enums.OrderStatus
    total: Decimal
    campaignDiscount: Decimal | null
    campaignName: string | null
    platformFeeAmount: Decimal | null
    connectedAccountId: string | null
    stripePaymentIntentId: string | null
    shippingFirstName: string | null
    shippingLastName: string | null
    shippingEmail: string | null
    shippingPhone: string | null
    shippingAddress: string | null
    shippingCity: string | null
    shippingState: string | null
    shippingZipCode: string | null
    shippingCountry: string | null
    deliveryMethod: string | null
    pickupLocationId: string | null
    pickupLocationName: string | null
    shippingApartment: string | null
    channel: string
    paymentMethod: string | null
    stripeTransferId: string | null
    refundedAt: Date | null
    stripeRefundId: string | null
    stripeCheckoutSessionId: string | null
    posSoldBy: string | null
    posReaderId: string | null
    posReaderPaymentIntentId: string | null
    createdAt: Date
    updatedAt: Date
    archivedAt: Date | null
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    userId?: boolean
    status?: boolean
    total?: boolean
    campaignDiscount?: boolean
    campaignName?: boolean
    platformFeeAmount?: boolean
    connectedAccountId?: boolean
    stripePaymentIntentId?: boolean
    shippingFirstName?: boolean
    shippingLastName?: boolean
    shippingEmail?: boolean
    shippingPhone?: boolean
    shippingAddress?: boolean
    shippingCity?: boolean
    shippingState?: boolean
    shippingZipCode?: boolean
    shippingCountry?: boolean
    deliveryMethod?: boolean
    pickupLocationId?: boolean
    pickupLocationName?: boolean
    shippingApartment?: boolean
    channel?: boolean
    paymentMethod?: boolean
    stripeTransferId?: boolean
    refundedAt?: boolean
    stripeRefundId?: boolean
    stripeCheckoutSessionId?: boolean
    posSoldBy?: boolean
    posReaderId?: boolean
    posReaderPaymentIntentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    User?: boolean | UserDefaultArgs<ExtArgs>
    OrderItem?: boolean | Order$OrderItemArgs<ExtArgs>
    WebhookLog?: boolean | Order$WebhookLogArgs<ExtArgs>
    StockHold?: boolean | Order$StockHoldArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    userId?: boolean
    status?: boolean
    total?: boolean
    campaignDiscount?: boolean
    campaignName?: boolean
    platformFeeAmount?: boolean
    connectedAccountId?: boolean
    stripePaymentIntentId?: boolean
    shippingFirstName?: boolean
    shippingLastName?: boolean
    shippingEmail?: boolean
    shippingPhone?: boolean
    shippingAddress?: boolean
    shippingCity?: boolean
    shippingState?: boolean
    shippingZipCode?: boolean
    shippingCountry?: boolean
    deliveryMethod?: boolean
    pickupLocationId?: boolean
    pickupLocationName?: boolean
    shippingApartment?: boolean
    channel?: boolean
    paymentMethod?: boolean
    stripeTransferId?: boolean
    refundedAt?: boolean
    stripeRefundId?: boolean
    stripeCheckoutSessionId?: boolean
    posSoldBy?: boolean
    posReaderId?: boolean
    posReaderPaymentIntentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    User?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    userId?: boolean
    status?: boolean
    total?: boolean
    campaignDiscount?: boolean
    campaignName?: boolean
    platformFeeAmount?: boolean
    connectedAccountId?: boolean
    stripePaymentIntentId?: boolean
    shippingFirstName?: boolean
    shippingLastName?: boolean
    shippingEmail?: boolean
    shippingPhone?: boolean
    shippingAddress?: boolean
    shippingCity?: boolean
    shippingState?: boolean
    shippingZipCode?: boolean
    shippingCountry?: boolean
    deliveryMethod?: boolean
    pickupLocationId?: boolean
    pickupLocationName?: boolean
    shippingApartment?: boolean
    channel?: boolean
    paymentMethod?: boolean
    stripeTransferId?: boolean
    refundedAt?: boolean
    stripeRefundId?: boolean
    stripeCheckoutSessionId?: boolean
    posSoldBy?: boolean
    posReaderId?: boolean
    posReaderPaymentIntentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
    User?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    orderNumber?: boolean
    userId?: boolean
    status?: boolean
    total?: boolean
    campaignDiscount?: boolean
    campaignName?: boolean
    platformFeeAmount?: boolean
    connectedAccountId?: boolean
    stripePaymentIntentId?: boolean
    shippingFirstName?: boolean
    shippingLastName?: boolean
    shippingEmail?: boolean
    shippingPhone?: boolean
    shippingAddress?: boolean
    shippingCity?: boolean
    shippingState?: boolean
    shippingZipCode?: boolean
    shippingCountry?: boolean
    deliveryMethod?: boolean
    pickupLocationId?: boolean
    pickupLocationName?: boolean
    shippingApartment?: boolean
    channel?: boolean
    paymentMethod?: boolean
    stripeTransferId?: boolean
    refundedAt?: boolean
    stripeRefundId?: boolean
    stripeCheckoutSessionId?: boolean
    posSoldBy?: boolean
    posReaderId?: boolean
    posReaderPaymentIntentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    archivedAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderNumber" | "userId" | "status" | "total" | "campaignDiscount" | "campaignName" | "platformFeeAmount" | "connectedAccountId" | "stripePaymentIntentId" | "shippingFirstName" | "shippingLastName" | "shippingEmail" | "shippingPhone" | "shippingAddress" | "shippingCity" | "shippingState" | "shippingZipCode" | "shippingCountry" | "deliveryMethod" | "pickupLocationId" | "pickupLocationName" | "shippingApartment" | "channel" | "paymentMethod" | "stripeTransferId" | "refundedAt" | "stripeRefundId" | "stripeCheckoutSessionId" | "posSoldBy" | "posReaderId" | "posReaderPaymentIntentId" | "createdAt" | "updatedAt" | "archivedAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    User?: boolean | UserDefaultArgs<ExtArgs>
    OrderItem?: boolean | Order$OrderItemArgs<ExtArgs>
    WebhookLog?: boolean | Order$WebhookLogArgs<ExtArgs>
    StockHold?: boolean | Order$StockHoldArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    User?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    User?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      User: Prisma.$UserPayload<ExtArgs>
      OrderItem: Prisma.$OrderItemPayload<ExtArgs>[]
      WebhookLog: Prisma.$WebhookLogPayload<ExtArgs>[]
      StockHold: Prisma.$StockHoldPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderNumber: string
      userId: string
      status: $Enums.OrderStatus
      total: Prisma.Decimal
      campaignDiscount: Prisma.Decimal | null
      campaignName: string | null
      platformFeeAmount: Prisma.Decimal | null
      connectedAccountId: string | null
      stripePaymentIntentId: string | null
      shippingFirstName: string | null
      shippingLastName: string | null
      shippingEmail: string | null
      shippingPhone: string | null
      shippingAddress: string | null
      shippingCity: string | null
      shippingState: string | null
      shippingZipCode: string | null
      shippingCountry: string | null
      deliveryMethod: string | null
      pickupLocationId: string | null
      pickupLocationName: string | null
      shippingApartment: string | null
      channel: string
      paymentMethod: string | null
      stripeTransferId: string | null
      refundedAt: Date | null
      stripeRefundId: string | null
      stripeCheckoutSessionId: string | null
      posSoldBy: string | null
      posReaderId: string | null
      posReaderPaymentIntentId: string | null
      createdAt: Date
      updatedAt: Date
      archivedAt: Date | null
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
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
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    User<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    OrderItem<T extends Order$OrderItemArgs<ExtArgs> = {}>(args?: Subset<T, Order$OrderItemArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    WebhookLog<T extends Order$WebhookLogArgs<ExtArgs> = {}>(args?: Subset<T, Order$WebhookLogArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    StockHold<T extends Order$StockHoldArgs<ExtArgs> = {}>(args?: Subset<T, Order$StockHoldArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly orderNumber: FieldRef<"Order", 'String'>
    readonly userId: FieldRef<"Order", 'String'>
    readonly status: FieldRef<"Order", 'OrderStatus'>
    readonly total: FieldRef<"Order", 'Decimal'>
    readonly campaignDiscount: FieldRef<"Order", 'Decimal'>
    readonly campaignName: FieldRef<"Order", 'String'>
    readonly platformFeeAmount: FieldRef<"Order", 'Decimal'>
    readonly connectedAccountId: FieldRef<"Order", 'String'>
    readonly stripePaymentIntentId: FieldRef<"Order", 'String'>
    readonly shippingFirstName: FieldRef<"Order", 'String'>
    readonly shippingLastName: FieldRef<"Order", 'String'>
    readonly shippingEmail: FieldRef<"Order", 'String'>
    readonly shippingPhone: FieldRef<"Order", 'String'>
    readonly shippingAddress: FieldRef<"Order", 'String'>
    readonly shippingCity: FieldRef<"Order", 'String'>
    readonly shippingState: FieldRef<"Order", 'String'>
    readonly shippingZipCode: FieldRef<"Order", 'String'>
    readonly shippingCountry: FieldRef<"Order", 'String'>
    readonly deliveryMethod: FieldRef<"Order", 'String'>
    readonly pickupLocationId: FieldRef<"Order", 'String'>
    readonly pickupLocationName: FieldRef<"Order", 'String'>
    readonly shippingApartment: FieldRef<"Order", 'String'>
    readonly channel: FieldRef<"Order", 'String'>
    readonly paymentMethod: FieldRef<"Order", 'String'>
    readonly stripeTransferId: FieldRef<"Order", 'String'>
    readonly refundedAt: FieldRef<"Order", 'DateTime'>
    readonly stripeRefundId: FieldRef<"Order", 'String'>
    readonly stripeCheckoutSessionId: FieldRef<"Order", 'String'>
    readonly posSoldBy: FieldRef<"Order", 'String'>
    readonly posReaderId: FieldRef<"Order", 'String'>
    readonly posReaderPaymentIntentId: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
    readonly updatedAt: FieldRef<"Order", 'DateTime'>
    readonly archivedAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.OrderItem
   */
  export type Order$OrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * Order.WebhookLog
   */
  export type Order$WebhookLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    where?: WebhookLogWhereInput
    orderBy?: WebhookLogOrderByWithRelationInput | WebhookLogOrderByWithRelationInput[]
    cursor?: WebhookLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WebhookLogScalarFieldEnum | WebhookLogScalarFieldEnum[]
  }

  /**
   * Order.StockHold
   */
  export type Order$StockHoldArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    where?: StockHoldWhereInput
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    cursor?: StockHoldWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StockHoldScalarFieldEnum | StockHoldScalarFieldEnum[]
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
  }


  /**
   * Model OrderItem
   */

  export type AggregateOrderItem = {
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  export type OrderItemAvgAggregateOutputType = {
    quantity: number | null
    price: Decimal | null
  }

  export type OrderItemSumAggregateOutputType = {
    quantity: number | null
    price: Decimal | null
  }

  export type OrderItemMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    productId: string | null
    variantId: string | null
    sku: string | null
    quantity: number | null
    price: Decimal | null
  }

  export type OrderItemMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    productId: string | null
    variantId: string | null
    sku: string | null
    quantity: number | null
    price: Decimal | null
  }

  export type OrderItemCountAggregateOutputType = {
    id: number
    orderId: number
    productId: number
    variantId: number
    sku: number
    quantity: number
    price: number
    _all: number
  }


  export type OrderItemAvgAggregateInputType = {
    quantity?: true
    price?: true
  }

  export type OrderItemSumAggregateInputType = {
    quantity?: true
    price?: true
  }

  export type OrderItemMinAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    variantId?: true
    sku?: true
    quantity?: true
    price?: true
  }

  export type OrderItemMaxAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    variantId?: true
    sku?: true
    quantity?: true
    price?: true
  }

  export type OrderItemCountAggregateInputType = {
    id?: true
    orderId?: true
    productId?: true
    variantId?: true
    sku?: true
    quantity?: true
    price?: true
    _all?: true
  }

  export type OrderItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItem to aggregate.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderItems
    **/
    _count?: true | OrderItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderItemMaxAggregateInputType
  }

  export type GetOrderItemAggregateType<T extends OrderItemAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderItem[P]>
      : GetScalarType<T[P], AggregateOrderItem[P]>
  }




  export type OrderItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithAggregationInput | OrderItemOrderByWithAggregationInput[]
    by: OrderItemScalarFieldEnum[] | OrderItemScalarFieldEnum
    having?: OrderItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderItemCountAggregateInputType | true
    _avg?: OrderItemAvgAggregateInputType
    _sum?: OrderItemSumAggregateInputType
    _min?: OrderItemMinAggregateInputType
    _max?: OrderItemMaxAggregateInputType
  }

  export type OrderItemGroupByOutputType = {
    id: string
    orderId: string
    productId: string
    variantId: string | null
    sku: string | null
    quantity: number
    price: Decimal
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  type GetOrderItemGroupByPayload<T extends OrderItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
            : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
        }
      >
    >


  export type OrderItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    variantId?: boolean
    sku?: boolean
    quantity?: boolean
    price?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    variantId?: boolean
    sku?: boolean
    quantity?: boolean
    price?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    productId?: boolean
    variantId?: boolean
    sku?: boolean
    quantity?: boolean
    price?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectScalar = {
    id?: boolean
    orderId?: boolean
    productId?: boolean
    variantId?: boolean
    sku?: boolean
    quantity?: boolean
    price?: boolean
  }

  export type OrderItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "productId" | "variantId" | "sku" | "quantity" | "price", ExtArgs["result"]["orderItem"]>
  export type OrderItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }
  export type OrderItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }
  export type OrderItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    ProductVariant?: boolean | OrderItem$ProductVariantArgs<ExtArgs>
  }

  export type $OrderItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderItem"
    objects: {
      Order: Prisma.$OrderPayload<ExtArgs>
      Product: Prisma.$ProductPayload<ExtArgs>
      ProductVariant: Prisma.$ProductVariantPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      productId: string
      variantId: string | null
      sku: string | null
      quantity: number
      price: Prisma.Decimal
    }, ExtArgs["result"]["orderItem"]>
    composites: {}
  }

  type OrderItemGetPayload<S extends boolean | null | undefined | OrderItemDefaultArgs> = $Result.GetResult<Prisma.$OrderItemPayload, S>

  type OrderItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderItemCountAggregateInputType | true
    }

  export interface OrderItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderItem'], meta: { name: 'OrderItem' } }
    /**
     * Find zero or one OrderItem that matches the filter.
     * @param {OrderItemFindUniqueArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderItemFindUniqueArgs>(args: SelectSubset<T, OrderItemFindUniqueArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderItemFindUniqueOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderItemFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderItemFindFirstArgs>(args?: SelectSubset<T, OrderItemFindFirstArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderItemFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderItems
     * const orderItems = await prisma.orderItem.findMany()
     * 
     * // Get first 10 OrderItems
     * const orderItems = await prisma.orderItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderItemFindManyArgs>(args?: SelectSubset<T, OrderItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderItem.
     * @param {OrderItemCreateArgs} args - Arguments to create a OrderItem.
     * @example
     * // Create one OrderItem
     * const OrderItem = await prisma.orderItem.create({
     *   data: {
     *     // ... data to create a OrderItem
     *   }
     * })
     * 
     */
    create<T extends OrderItemCreateArgs>(args: SelectSubset<T, OrderItemCreateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderItems.
     * @param {OrderItemCreateManyArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderItemCreateManyArgs>(args?: SelectSubset<T, OrderItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderItems and returns the data saved in the database.
     * @param {OrderItemCreateManyAndReturnArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderItemCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderItem.
     * @param {OrderItemDeleteArgs} args - Arguments to delete one OrderItem.
     * @example
     * // Delete one OrderItem
     * const OrderItem = await prisma.orderItem.delete({
     *   where: {
     *     // ... filter to delete one OrderItem
     *   }
     * })
     * 
     */
    delete<T extends OrderItemDeleteArgs>(args: SelectSubset<T, OrderItemDeleteArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderItem.
     * @param {OrderItemUpdateArgs} args - Arguments to update one OrderItem.
     * @example
     * // Update one OrderItem
     * const orderItem = await prisma.orderItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderItemUpdateArgs>(args: SelectSubset<T, OrderItemUpdateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderItems.
     * @param {OrderItemDeleteManyArgs} args - Arguments to filter OrderItems to delete.
     * @example
     * // Delete a few OrderItems
     * const { count } = await prisma.orderItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderItemDeleteManyArgs>(args?: SelectSubset<T, OrderItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderItemUpdateManyArgs>(args: SelectSubset<T, OrderItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems and returns the data updated in the database.
     * @param {OrderItemUpdateManyAndReturnArgs} args - Arguments to update many OrderItems.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderItemUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderItem.
     * @param {OrderItemUpsertArgs} args - Arguments to update or create a OrderItem.
     * @example
     * // Update or create a OrderItem
     * const orderItem = await prisma.orderItem.upsert({
     *   create: {
     *     // ... data to create a OrderItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderItem we want to update
     *   }
     * })
     */
    upsert<T extends OrderItemUpsertArgs>(args: SelectSubset<T, OrderItemUpsertArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemCountArgs} args - Arguments to filter OrderItems to count.
     * @example
     * // Count the number of OrderItems
     * const count = await prisma.orderItem.count({
     *   where: {
     *     // ... the filter for the OrderItems we want to count
     *   }
     * })
    **/
    count<T extends OrderItemCountArgs>(
      args?: Subset<T, OrderItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderItemAggregateArgs>(args: Subset<T, OrderItemAggregateArgs>): Prisma.PrismaPromise<GetOrderItemAggregateType<T>>

    /**
     * Group by OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemGroupByArgs} args - Group by arguments.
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
      T extends OrderItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderItemGroupByArgs['orderBy'] }
        : { orderBy?: OrderItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderItem model
   */
  readonly fields: OrderItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    ProductVariant<T extends OrderItem$ProductVariantArgs<ExtArgs> = {}>(args?: Subset<T, OrderItem$ProductVariantArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the OrderItem model
   */
  interface OrderItemFieldRefs {
    readonly id: FieldRef<"OrderItem", 'String'>
    readonly orderId: FieldRef<"OrderItem", 'String'>
    readonly productId: FieldRef<"OrderItem", 'String'>
    readonly variantId: FieldRef<"OrderItem", 'String'>
    readonly sku: FieldRef<"OrderItem", 'String'>
    readonly quantity: FieldRef<"OrderItem", 'Int'>
    readonly price: FieldRef<"OrderItem", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * OrderItem findUnique
   */
  export type OrderItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findUniqueOrThrow
   */
  export type OrderItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findFirst
   */
  export type OrderItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findFirstOrThrow
   */
  export type OrderItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findMany
   */
  export type OrderItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItems to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem create
   */
  export type OrderItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderItem.
     */
    data: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
  }

  /**
   * OrderItem createMany
   */
  export type OrderItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderItem createManyAndReturn
   */
  export type OrderItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem update
   */
  export type OrderItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderItem.
     */
    data: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
    /**
     * Choose, which OrderItem to update.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem updateMany
   */
  export type OrderItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
  }

  /**
   * OrderItem updateManyAndReturn
   */
  export type OrderItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem upsert
   */
  export type OrderItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderItem to update in case it exists.
     */
    where: OrderItemWhereUniqueInput
    /**
     * In case the OrderItem found by the `where` argument doesn't exist, create a new OrderItem with this data.
     */
    create: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
    /**
     * In case the OrderItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
  }

  /**
   * OrderItem delete
   */
  export type OrderItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter which OrderItem to delete.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem deleteMany
   */
  export type OrderItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItems to delete
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to delete.
     */
    limit?: number
  }

  /**
   * OrderItem.ProductVariant
   */
  export type OrderItem$ProductVariantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    where?: ProductVariantWhereInput
  }

  /**
   * OrderItem without action
   */
  export type OrderItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    price: Decimal | null
  }

  export type ProductSumAggregateOutputType = {
    price: Decimal | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    price: Decimal | null
    slug: string | null
    category: string | null
    createdAt: Date | null
    updatedAt: Date | null
    inStock: boolean | null
    isActive: boolean | null
    dropId: string | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    price: Decimal | null
    slug: string | null
    category: string | null
    createdAt: Date | null
    updatedAt: Date | null
    inStock: boolean | null
    isActive: boolean | null
    dropId: string | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    name: number
    description: number
    price: number
    images: number
    slug: number
    category: number
    createdAt: number
    updatedAt: number
    inStock: number
    isActive: number
    dropId: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    price?: true
  }

  export type ProductSumAggregateInputType = {
    price?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    price?: true
    slug?: true
    category?: true
    createdAt?: true
    updatedAt?: true
    inStock?: true
    isActive?: true
    dropId?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    price?: true
    slug?: true
    category?: true
    createdAt?: true
    updatedAt?: true
    inStock?: true
    isActive?: true
    dropId?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    price?: true
    images?: true
    slug?: true
    category?: true
    createdAt?: true
    updatedAt?: true
    inStock?: true
    isActive?: true
    dropId?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    name: string
    description: string | null
    price: Decimal
    images: string[]
    slug: string
    category: string | null
    createdAt: Date
    updatedAt: Date
    inStock: boolean
    isActive: boolean
    dropId: string | null
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    images?: boolean
    slug?: boolean
    category?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inStock?: boolean
    isActive?: boolean
    dropId?: boolean
    OrderItem?: boolean | Product$OrderItemArgs<ExtArgs>
    Drop?: boolean | Product$DropArgs<ExtArgs>
    ProductVariant?: boolean | Product$ProductVariantArgs<ExtArgs>
    ProductArchive?: boolean | Product$ProductArchiveArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    images?: boolean
    slug?: boolean
    category?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inStock?: boolean
    isActive?: boolean
    dropId?: boolean
    Drop?: boolean | Product$DropArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    images?: boolean
    slug?: boolean
    category?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inStock?: boolean
    isActive?: boolean
    dropId?: boolean
    Drop?: boolean | Product$DropArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    price?: boolean
    images?: boolean
    slug?: boolean
    category?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    inStock?: boolean
    isActive?: boolean
    dropId?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "price" | "images" | "slug" | "category" | "createdAt" | "updatedAt" | "inStock" | "isActive" | "dropId", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    OrderItem?: boolean | Product$OrderItemArgs<ExtArgs>
    Drop?: boolean | Product$DropArgs<ExtArgs>
    ProductVariant?: boolean | Product$ProductVariantArgs<ExtArgs>
    ProductArchive?: boolean | Product$ProductArchiveArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Drop?: boolean | Product$DropArgs<ExtArgs>
  }
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Drop?: boolean | Product$DropArgs<ExtArgs>
  }

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      OrderItem: Prisma.$OrderItemPayload<ExtArgs>[]
      Drop: Prisma.$DropPayload<ExtArgs> | null
      ProductVariant: Prisma.$ProductVariantPayload<ExtArgs>[]
      ProductArchive: Prisma.$ProductArchivePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      price: Prisma.Decimal
      images: string[]
      slug: string
      category: string | null
      createdAt: Date
      updatedAt: Date
      inStock: boolean
      isActive: boolean
      dropId: string | null
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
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
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    OrderItem<T extends Product$OrderItemArgs<ExtArgs> = {}>(args?: Subset<T, Product$OrderItemArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Drop<T extends Product$DropArgs<ExtArgs> = {}>(args?: Subset<T, Product$DropArgs<ExtArgs>>): Prisma__DropClient<$Result.GetResult<Prisma.$DropPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    ProductVariant<T extends Product$ProductVariantArgs<ExtArgs> = {}>(args?: Subset<T, Product$ProductVariantArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ProductArchive<T extends Product$ProductArchiveArgs<ExtArgs> = {}>(args?: Subset<T, Product$ProductArchiveArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly name: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly price: FieldRef<"Product", 'Decimal'>
    readonly images: FieldRef<"Product", 'String[]'>
    readonly slug: FieldRef<"Product", 'String'>
    readonly category: FieldRef<"Product", 'String'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
    readonly inStock: FieldRef<"Product", 'Boolean'>
    readonly isActive: FieldRef<"Product", 'Boolean'>
    readonly dropId: FieldRef<"Product", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.OrderItem
   */
  export type Product$OrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * Product.Drop
   */
  export type Product$DropArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Drop
     */
    select?: DropSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Drop
     */
    omit?: DropOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DropInclude<ExtArgs> | null
    where?: DropWhereInput
  }

  /**
   * Product.ProductVariant
   */
  export type Product$ProductVariantArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    where?: ProductVariantWhereInput
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    cursor?: ProductVariantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * Product.ProductArchive
   */
  export type Product$ProductArchiveArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    where?: ProductArchiveWhereInput
    orderBy?: ProductArchiveOrderByWithRelationInput | ProductArchiveOrderByWithRelationInput[]
    cursor?: ProductArchiveWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductArchiveScalarFieldEnum | ProductArchiveScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model ProductVariant
   */

  export type AggregateProductVariant = {
    _count: ProductVariantCountAggregateOutputType | null
    _avg: ProductVariantAvgAggregateOutputType | null
    _sum: ProductVariantSumAggregateOutputType | null
    _min: ProductVariantMinAggregateOutputType | null
    _max: ProductVariantMaxAggregateOutputType | null
  }

  export type ProductVariantAvgAggregateOutputType = {
    stock: number | null
  }

  export type ProductVariantSumAggregateOutputType = {
    stock: number | null
  }

  export type ProductVariantMinAggregateOutputType = {
    id: string | null
    productId: string | null
    size: string | null
    color: string | null
    sku: string | null
    stock: number | null
  }

  export type ProductVariantMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    size: string | null
    color: string | null
    sku: string | null
    stock: number | null
  }

  export type ProductVariantCountAggregateOutputType = {
    id: number
    productId: number
    size: number
    color: number
    sku: number
    stock: number
    _all: number
  }


  export type ProductVariantAvgAggregateInputType = {
    stock?: true
  }

  export type ProductVariantSumAggregateInputType = {
    stock?: true
  }

  export type ProductVariantMinAggregateInputType = {
    id?: true
    productId?: true
    size?: true
    color?: true
    sku?: true
    stock?: true
  }

  export type ProductVariantMaxAggregateInputType = {
    id?: true
    productId?: true
    size?: true
    color?: true
    sku?: true
    stock?: true
  }

  export type ProductVariantCountAggregateInputType = {
    id?: true
    productId?: true
    size?: true
    color?: true
    sku?: true
    stock?: true
    _all?: true
  }

  export type ProductVariantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVariant to aggregate.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductVariants
    **/
    _count?: true | ProductVariantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductVariantAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductVariantSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductVariantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductVariantMaxAggregateInputType
  }

  export type GetProductVariantAggregateType<T extends ProductVariantAggregateArgs> = {
        [P in keyof T & keyof AggregateProductVariant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductVariant[P]>
      : GetScalarType<T[P], AggregateProductVariant[P]>
  }




  export type ProductVariantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductVariantWhereInput
    orderBy?: ProductVariantOrderByWithAggregationInput | ProductVariantOrderByWithAggregationInput[]
    by: ProductVariantScalarFieldEnum[] | ProductVariantScalarFieldEnum
    having?: ProductVariantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductVariantCountAggregateInputType | true
    _avg?: ProductVariantAvgAggregateInputType
    _sum?: ProductVariantSumAggregateInputType
    _min?: ProductVariantMinAggregateInputType
    _max?: ProductVariantMaxAggregateInputType
  }

  export type ProductVariantGroupByOutputType = {
    id: string
    productId: string
    size: string
    color: string | null
    sku: string
    stock: number
    _count: ProductVariantCountAggregateOutputType | null
    _avg: ProductVariantAvgAggregateOutputType | null
    _sum: ProductVariantSumAggregateOutputType | null
    _min: ProductVariantMinAggregateOutputType | null
    _max: ProductVariantMaxAggregateOutputType | null
  }

  type GetProductVariantGroupByPayload<T extends ProductVariantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductVariantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductVariantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductVariantGroupByOutputType[P]>
            : GetScalarType<T[P], ProductVariantGroupByOutputType[P]>
        }
      >
    >


  export type ProductVariantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    size?: boolean
    color?: boolean
    sku?: boolean
    stock?: boolean
    OrderItem?: boolean | ProductVariant$OrderItemArgs<ExtArgs>
    StockHold?: boolean | ProductVariant$StockHoldArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    _count?: boolean | ProductVariantCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    size?: boolean
    color?: boolean
    sku?: boolean
    stock?: boolean
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    size?: boolean
    color?: boolean
    sku?: boolean
    stock?: boolean
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productVariant"]>

  export type ProductVariantSelectScalar = {
    id?: boolean
    productId?: boolean
    size?: boolean
    color?: boolean
    sku?: boolean
    stock?: boolean
  }

  export type ProductVariantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "size" | "color" | "sku" | "stock", ExtArgs["result"]["productVariant"]>
  export type ProductVariantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    OrderItem?: boolean | ProductVariant$OrderItemArgs<ExtArgs>
    StockHold?: boolean | ProductVariant$StockHoldArgs<ExtArgs>
    Product?: boolean | ProductDefaultArgs<ExtArgs>
    _count?: boolean | ProductVariantCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductVariantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductVariantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductVariantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductVariant"
    objects: {
      OrderItem: Prisma.$OrderItemPayload<ExtArgs>[]
      StockHold: Prisma.$StockHoldPayload<ExtArgs>[]
      Product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      size: string
      color: string | null
      sku: string
      stock: number
    }, ExtArgs["result"]["productVariant"]>
    composites: {}
  }

  type ProductVariantGetPayload<S extends boolean | null | undefined | ProductVariantDefaultArgs> = $Result.GetResult<Prisma.$ProductVariantPayload, S>

  type ProductVariantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductVariantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductVariantCountAggregateInputType | true
    }

  export interface ProductVariantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductVariant'], meta: { name: 'ProductVariant' } }
    /**
     * Find zero or one ProductVariant that matches the filter.
     * @param {ProductVariantFindUniqueArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductVariantFindUniqueArgs>(args: SelectSubset<T, ProductVariantFindUniqueArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductVariant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductVariantFindUniqueOrThrowArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductVariantFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductVariantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVariant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindFirstArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductVariantFindFirstArgs>(args?: SelectSubset<T, ProductVariantFindFirstArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductVariant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindFirstOrThrowArgs} args - Arguments to find a ProductVariant
     * @example
     * // Get one ProductVariant
     * const productVariant = await prisma.productVariant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductVariantFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductVariantFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductVariants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductVariants
     * const productVariants = await prisma.productVariant.findMany()
     * 
     * // Get first 10 ProductVariants
     * const productVariants = await prisma.productVariant.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductVariantFindManyArgs>(args?: SelectSubset<T, ProductVariantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductVariant.
     * @param {ProductVariantCreateArgs} args - Arguments to create a ProductVariant.
     * @example
     * // Create one ProductVariant
     * const ProductVariant = await prisma.productVariant.create({
     *   data: {
     *     // ... data to create a ProductVariant
     *   }
     * })
     * 
     */
    create<T extends ProductVariantCreateArgs>(args: SelectSubset<T, ProductVariantCreateArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductVariants.
     * @param {ProductVariantCreateManyArgs} args - Arguments to create many ProductVariants.
     * @example
     * // Create many ProductVariants
     * const productVariant = await prisma.productVariant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductVariantCreateManyArgs>(args?: SelectSubset<T, ProductVariantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductVariants and returns the data saved in the database.
     * @param {ProductVariantCreateManyAndReturnArgs} args - Arguments to create many ProductVariants.
     * @example
     * // Create many ProductVariants
     * const productVariant = await prisma.productVariant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductVariants and only return the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductVariantCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductVariantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductVariant.
     * @param {ProductVariantDeleteArgs} args - Arguments to delete one ProductVariant.
     * @example
     * // Delete one ProductVariant
     * const ProductVariant = await prisma.productVariant.delete({
     *   where: {
     *     // ... filter to delete one ProductVariant
     *   }
     * })
     * 
     */
    delete<T extends ProductVariantDeleteArgs>(args: SelectSubset<T, ProductVariantDeleteArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductVariant.
     * @param {ProductVariantUpdateArgs} args - Arguments to update one ProductVariant.
     * @example
     * // Update one ProductVariant
     * const productVariant = await prisma.productVariant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductVariantUpdateArgs>(args: SelectSubset<T, ProductVariantUpdateArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductVariants.
     * @param {ProductVariantDeleteManyArgs} args - Arguments to filter ProductVariants to delete.
     * @example
     * // Delete a few ProductVariants
     * const { count } = await prisma.productVariant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductVariantDeleteManyArgs>(args?: SelectSubset<T, ProductVariantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVariants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductVariants
     * const productVariant = await prisma.productVariant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductVariantUpdateManyArgs>(args: SelectSubset<T, ProductVariantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductVariants and returns the data updated in the database.
     * @param {ProductVariantUpdateManyAndReturnArgs} args - Arguments to update many ProductVariants.
     * @example
     * // Update many ProductVariants
     * const productVariant = await prisma.productVariant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductVariants and only return the `id`
     * const productVariantWithIdOnly = await prisma.productVariant.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProductVariantUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductVariantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductVariant.
     * @param {ProductVariantUpsertArgs} args - Arguments to update or create a ProductVariant.
     * @example
     * // Update or create a ProductVariant
     * const productVariant = await prisma.productVariant.upsert({
     *   create: {
     *     // ... data to create a ProductVariant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductVariant we want to update
     *   }
     * })
     */
    upsert<T extends ProductVariantUpsertArgs>(args: SelectSubset<T, ProductVariantUpsertArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductVariants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantCountArgs} args - Arguments to filter ProductVariants to count.
     * @example
     * // Count the number of ProductVariants
     * const count = await prisma.productVariant.count({
     *   where: {
     *     // ... the filter for the ProductVariants we want to count
     *   }
     * })
    **/
    count<T extends ProductVariantCountArgs>(
      args?: Subset<T, ProductVariantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductVariantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductVariant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductVariantAggregateArgs>(args: Subset<T, ProductVariantAggregateArgs>): Prisma.PrismaPromise<GetProductVariantAggregateType<T>>

    /**
     * Group by ProductVariant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductVariantGroupByArgs} args - Group by arguments.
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
      T extends ProductVariantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductVariantGroupByArgs['orderBy'] }
        : { orderBy?: ProductVariantGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductVariantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductVariantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductVariant model
   */
  readonly fields: ProductVariantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductVariant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductVariantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    OrderItem<T extends ProductVariant$OrderItemArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$OrderItemArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    StockHold<T extends ProductVariant$StockHoldArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariant$StockHoldArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ProductVariant model
   */
  interface ProductVariantFieldRefs {
    readonly id: FieldRef<"ProductVariant", 'String'>
    readonly productId: FieldRef<"ProductVariant", 'String'>
    readonly size: FieldRef<"ProductVariant", 'String'>
    readonly color: FieldRef<"ProductVariant", 'String'>
    readonly sku: FieldRef<"ProductVariant", 'String'>
    readonly stock: FieldRef<"ProductVariant", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ProductVariant findUnique
   */
  export type ProductVariantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant findUniqueOrThrow
   */
  export type ProductVariantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant findFirst
   */
  export type ProductVariantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVariants.
     */
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant findFirstOrThrow
   */
  export type ProductVariantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariant to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductVariants.
     */
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant findMany
   */
  export type ProductVariantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter, which ProductVariants to fetch.
     */
    where?: ProductVariantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductVariants to fetch.
     */
    orderBy?: ProductVariantOrderByWithRelationInput | ProductVariantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductVariants.
     */
    cursor?: ProductVariantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductVariants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductVariants.
     */
    skip?: number
    distinct?: ProductVariantScalarFieldEnum | ProductVariantScalarFieldEnum[]
  }

  /**
   * ProductVariant create
   */
  export type ProductVariantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductVariant.
     */
    data: XOR<ProductVariantCreateInput, ProductVariantUncheckedCreateInput>
  }

  /**
   * ProductVariant createMany
   */
  export type ProductVariantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductVariants.
     */
    data: ProductVariantCreateManyInput | ProductVariantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductVariant createManyAndReturn
   */
  export type ProductVariantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * The data used to create many ProductVariants.
     */
    data: ProductVariantCreateManyInput | ProductVariantCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductVariant update
   */
  export type ProductVariantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductVariant.
     */
    data: XOR<ProductVariantUpdateInput, ProductVariantUncheckedUpdateInput>
    /**
     * Choose, which ProductVariant to update.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant updateMany
   */
  export type ProductVariantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductVariants.
     */
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyInput>
    /**
     * Filter which ProductVariants to update
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to update.
     */
    limit?: number
  }

  /**
   * ProductVariant updateManyAndReturn
   */
  export type ProductVariantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * The data used to update ProductVariants.
     */
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyInput>
    /**
     * Filter which ProductVariants to update
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductVariant upsert
   */
  export type ProductVariantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductVariant to update in case it exists.
     */
    where: ProductVariantWhereUniqueInput
    /**
     * In case the ProductVariant found by the `where` argument doesn't exist, create a new ProductVariant with this data.
     */
    create: XOR<ProductVariantCreateInput, ProductVariantUncheckedCreateInput>
    /**
     * In case the ProductVariant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductVariantUpdateInput, ProductVariantUncheckedUpdateInput>
  }

  /**
   * ProductVariant delete
   */
  export type ProductVariantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
    /**
     * Filter which ProductVariant to delete.
     */
    where: ProductVariantWhereUniqueInput
  }

  /**
   * ProductVariant deleteMany
   */
  export type ProductVariantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductVariants to delete
     */
    where?: ProductVariantWhereInput
    /**
     * Limit how many ProductVariants to delete.
     */
    limit?: number
  }

  /**
   * ProductVariant.OrderItem
   */
  export type ProductVariant$OrderItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * ProductVariant.StockHold
   */
  export type ProductVariant$StockHoldArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    where?: StockHoldWhereInput
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    cursor?: StockHoldWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StockHoldScalarFieldEnum | StockHoldScalarFieldEnum[]
  }

  /**
   * ProductVariant without action
   */
  export type ProductVariantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductVariant
     */
    select?: ProductVariantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductVariant
     */
    omit?: ProductVariantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductVariantInclude<ExtArgs> | null
  }


  /**
   * Model StockHold
   */

  export type AggregateStockHold = {
    _count: StockHoldCountAggregateOutputType | null
    _avg: StockHoldAvgAggregateOutputType | null
    _sum: StockHoldSumAggregateOutputType | null
    _min: StockHoldMinAggregateOutputType | null
    _max: StockHoldMaxAggregateOutputType | null
  }

  export type StockHoldAvgAggregateOutputType = {
    quantity: number | null
  }

  export type StockHoldSumAggregateOutputType = {
    quantity: number | null
  }

  export type StockHoldMinAggregateOutputType = {
    id: string | null
    variantId: string | null
    quantity: number | null
    orderId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type StockHoldMaxAggregateOutputType = {
    id: string | null
    variantId: string | null
    quantity: number | null
    orderId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type StockHoldCountAggregateOutputType = {
    id: number
    variantId: number
    quantity: number
    orderId: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type StockHoldAvgAggregateInputType = {
    quantity?: true
  }

  export type StockHoldSumAggregateInputType = {
    quantity?: true
  }

  export type StockHoldMinAggregateInputType = {
    id?: true
    variantId?: true
    quantity?: true
    orderId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type StockHoldMaxAggregateInputType = {
    id?: true
    variantId?: true
    quantity?: true
    orderId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type StockHoldCountAggregateInputType = {
    id?: true
    variantId?: true
    quantity?: true
    orderId?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type StockHoldAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockHold to aggregate.
     */
    where?: StockHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockHolds to fetch.
     */
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StockHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StockHolds
    **/
    _count?: true | StockHoldCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StockHoldAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StockHoldSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StockHoldMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StockHoldMaxAggregateInputType
  }

  export type GetStockHoldAggregateType<T extends StockHoldAggregateArgs> = {
        [P in keyof T & keyof AggregateStockHold]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStockHold[P]>
      : GetScalarType<T[P], AggregateStockHold[P]>
  }




  export type StockHoldGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StockHoldWhereInput
    orderBy?: StockHoldOrderByWithAggregationInput | StockHoldOrderByWithAggregationInput[]
    by: StockHoldScalarFieldEnum[] | StockHoldScalarFieldEnum
    having?: StockHoldScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StockHoldCountAggregateInputType | true
    _avg?: StockHoldAvgAggregateInputType
    _sum?: StockHoldSumAggregateInputType
    _min?: StockHoldMinAggregateInputType
    _max?: StockHoldMaxAggregateInputType
  }

  export type StockHoldGroupByOutputType = {
    id: string
    variantId: string
    quantity: number
    orderId: string
    expiresAt: Date
    createdAt: Date
    _count: StockHoldCountAggregateOutputType | null
    _avg: StockHoldAvgAggregateOutputType | null
    _sum: StockHoldSumAggregateOutputType | null
    _min: StockHoldMinAggregateOutputType | null
    _max: StockHoldMaxAggregateOutputType | null
  }

  type GetStockHoldGroupByPayload<T extends StockHoldGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StockHoldGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StockHoldGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StockHoldGroupByOutputType[P]>
            : GetScalarType<T[P], StockHoldGroupByOutputType[P]>
        }
      >
    >


  export type StockHoldSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    quantity?: boolean
    orderId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockHold"]>

  export type StockHoldSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    quantity?: boolean
    orderId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockHold"]>

  export type StockHoldSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    variantId?: boolean
    quantity?: boolean
    orderId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stockHold"]>

  export type StockHoldSelectScalar = {
    id?: boolean
    variantId?: boolean
    quantity?: boolean
    orderId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type StockHoldOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "variantId" | "quantity" | "orderId" | "expiresAt" | "createdAt", ExtArgs["result"]["stockHold"]>
  export type StockHoldInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type StockHoldIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }
  export type StockHoldIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | OrderDefaultArgs<ExtArgs>
    ProductVariant?: boolean | ProductVariantDefaultArgs<ExtArgs>
  }

  export type $StockHoldPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StockHold"
    objects: {
      Order: Prisma.$OrderPayload<ExtArgs>
      ProductVariant: Prisma.$ProductVariantPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      variantId: string
      quantity: number
      orderId: string
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["stockHold"]>
    composites: {}
  }

  type StockHoldGetPayload<S extends boolean | null | undefined | StockHoldDefaultArgs> = $Result.GetResult<Prisma.$StockHoldPayload, S>

  type StockHoldCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StockHoldFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StockHoldCountAggregateInputType | true
    }

  export interface StockHoldDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StockHold'], meta: { name: 'StockHold' } }
    /**
     * Find zero or one StockHold that matches the filter.
     * @param {StockHoldFindUniqueArgs} args - Arguments to find a StockHold
     * @example
     * // Get one StockHold
     * const stockHold = await prisma.stockHold.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StockHoldFindUniqueArgs>(args: SelectSubset<T, StockHoldFindUniqueArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one StockHold that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StockHoldFindUniqueOrThrowArgs} args - Arguments to find a StockHold
     * @example
     * // Get one StockHold
     * const stockHold = await prisma.stockHold.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StockHoldFindUniqueOrThrowArgs>(args: SelectSubset<T, StockHoldFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockHold that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldFindFirstArgs} args - Arguments to find a StockHold
     * @example
     * // Get one StockHold
     * const stockHold = await prisma.stockHold.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StockHoldFindFirstArgs>(args?: SelectSubset<T, StockHoldFindFirstArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first StockHold that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldFindFirstOrThrowArgs} args - Arguments to find a StockHold
     * @example
     * // Get one StockHold
     * const stockHold = await prisma.stockHold.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StockHoldFindFirstOrThrowArgs>(args?: SelectSubset<T, StockHoldFindFirstOrThrowArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more StockHolds that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StockHolds
     * const stockHolds = await prisma.stockHold.findMany()
     * 
     * // Get first 10 StockHolds
     * const stockHolds = await prisma.stockHold.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const stockHoldWithIdOnly = await prisma.stockHold.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StockHoldFindManyArgs>(args?: SelectSubset<T, StockHoldFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a StockHold.
     * @param {StockHoldCreateArgs} args - Arguments to create a StockHold.
     * @example
     * // Create one StockHold
     * const StockHold = await prisma.stockHold.create({
     *   data: {
     *     // ... data to create a StockHold
     *   }
     * })
     * 
     */
    create<T extends StockHoldCreateArgs>(args: SelectSubset<T, StockHoldCreateArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many StockHolds.
     * @param {StockHoldCreateManyArgs} args - Arguments to create many StockHolds.
     * @example
     * // Create many StockHolds
     * const stockHold = await prisma.stockHold.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StockHoldCreateManyArgs>(args?: SelectSubset<T, StockHoldCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StockHolds and returns the data saved in the database.
     * @param {StockHoldCreateManyAndReturnArgs} args - Arguments to create many StockHolds.
     * @example
     * // Create many StockHolds
     * const stockHold = await prisma.stockHold.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StockHolds and only return the `id`
     * const stockHoldWithIdOnly = await prisma.stockHold.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StockHoldCreateManyAndReturnArgs>(args?: SelectSubset<T, StockHoldCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a StockHold.
     * @param {StockHoldDeleteArgs} args - Arguments to delete one StockHold.
     * @example
     * // Delete one StockHold
     * const StockHold = await prisma.stockHold.delete({
     *   where: {
     *     // ... filter to delete one StockHold
     *   }
     * })
     * 
     */
    delete<T extends StockHoldDeleteArgs>(args: SelectSubset<T, StockHoldDeleteArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one StockHold.
     * @param {StockHoldUpdateArgs} args - Arguments to update one StockHold.
     * @example
     * // Update one StockHold
     * const stockHold = await prisma.stockHold.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StockHoldUpdateArgs>(args: SelectSubset<T, StockHoldUpdateArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more StockHolds.
     * @param {StockHoldDeleteManyArgs} args - Arguments to filter StockHolds to delete.
     * @example
     * // Delete a few StockHolds
     * const { count } = await prisma.stockHold.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StockHoldDeleteManyArgs>(args?: SelectSubset<T, StockHoldDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockHolds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StockHolds
     * const stockHold = await prisma.stockHold.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StockHoldUpdateManyArgs>(args: SelectSubset<T, StockHoldUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StockHolds and returns the data updated in the database.
     * @param {StockHoldUpdateManyAndReturnArgs} args - Arguments to update many StockHolds.
     * @example
     * // Update many StockHolds
     * const stockHold = await prisma.stockHold.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more StockHolds and only return the `id`
     * const stockHoldWithIdOnly = await prisma.stockHold.updateManyAndReturn({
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
    updateManyAndReturn<T extends StockHoldUpdateManyAndReturnArgs>(args: SelectSubset<T, StockHoldUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one StockHold.
     * @param {StockHoldUpsertArgs} args - Arguments to update or create a StockHold.
     * @example
     * // Update or create a StockHold
     * const stockHold = await prisma.stockHold.upsert({
     *   create: {
     *     // ... data to create a StockHold
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StockHold we want to update
     *   }
     * })
     */
    upsert<T extends StockHoldUpsertArgs>(args: SelectSubset<T, StockHoldUpsertArgs<ExtArgs>>): Prisma__StockHoldClient<$Result.GetResult<Prisma.$StockHoldPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of StockHolds.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldCountArgs} args - Arguments to filter StockHolds to count.
     * @example
     * // Count the number of StockHolds
     * const count = await prisma.stockHold.count({
     *   where: {
     *     // ... the filter for the StockHolds we want to count
     *   }
     * })
    **/
    count<T extends StockHoldCountArgs>(
      args?: Subset<T, StockHoldCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StockHoldCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StockHold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StockHoldAggregateArgs>(args: Subset<T, StockHoldAggregateArgs>): Prisma.PrismaPromise<GetStockHoldAggregateType<T>>

    /**
     * Group by StockHold.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StockHoldGroupByArgs} args - Group by arguments.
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
      T extends StockHoldGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StockHoldGroupByArgs['orderBy'] }
        : { orderBy?: StockHoldGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, StockHoldGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStockHoldGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StockHold model
   */
  readonly fields: StockHoldFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StockHold.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StockHoldClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    ProductVariant<T extends ProductVariantDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductVariantDefaultArgs<ExtArgs>>): Prisma__ProductVariantClient<$Result.GetResult<Prisma.$ProductVariantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the StockHold model
   */
  interface StockHoldFieldRefs {
    readonly id: FieldRef<"StockHold", 'String'>
    readonly variantId: FieldRef<"StockHold", 'String'>
    readonly quantity: FieldRef<"StockHold", 'Int'>
    readonly orderId: FieldRef<"StockHold", 'String'>
    readonly expiresAt: FieldRef<"StockHold", 'DateTime'>
    readonly createdAt: FieldRef<"StockHold", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StockHold findUnique
   */
  export type StockHoldFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter, which StockHold to fetch.
     */
    where: StockHoldWhereUniqueInput
  }

  /**
   * StockHold findUniqueOrThrow
   */
  export type StockHoldFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter, which StockHold to fetch.
     */
    where: StockHoldWhereUniqueInput
  }

  /**
   * StockHold findFirst
   */
  export type StockHoldFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter, which StockHold to fetch.
     */
    where?: StockHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockHolds to fetch.
     */
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockHolds.
     */
    cursor?: StockHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockHolds.
     */
    distinct?: StockHoldScalarFieldEnum | StockHoldScalarFieldEnum[]
  }

  /**
   * StockHold findFirstOrThrow
   */
  export type StockHoldFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter, which StockHold to fetch.
     */
    where?: StockHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockHolds to fetch.
     */
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StockHolds.
     */
    cursor?: StockHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockHolds.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StockHolds.
     */
    distinct?: StockHoldScalarFieldEnum | StockHoldScalarFieldEnum[]
  }

  /**
   * StockHold findMany
   */
  export type StockHoldFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter, which StockHolds to fetch.
     */
    where?: StockHoldWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StockHolds to fetch.
     */
    orderBy?: StockHoldOrderByWithRelationInput | StockHoldOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StockHolds.
     */
    cursor?: StockHoldWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StockHolds from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StockHolds.
     */
    skip?: number
    distinct?: StockHoldScalarFieldEnum | StockHoldScalarFieldEnum[]
  }

  /**
   * StockHold create
   */
  export type StockHoldCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * The data needed to create a StockHold.
     */
    data: XOR<StockHoldCreateInput, StockHoldUncheckedCreateInput>
  }

  /**
   * StockHold createMany
   */
  export type StockHoldCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StockHolds.
     */
    data: StockHoldCreateManyInput | StockHoldCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * StockHold createManyAndReturn
   */
  export type StockHoldCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * The data used to create many StockHolds.
     */
    data: StockHoldCreateManyInput | StockHoldCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StockHold update
   */
  export type StockHoldUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * The data needed to update a StockHold.
     */
    data: XOR<StockHoldUpdateInput, StockHoldUncheckedUpdateInput>
    /**
     * Choose, which StockHold to update.
     */
    where: StockHoldWhereUniqueInput
  }

  /**
   * StockHold updateMany
   */
  export type StockHoldUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StockHolds.
     */
    data: XOR<StockHoldUpdateManyMutationInput, StockHoldUncheckedUpdateManyInput>
    /**
     * Filter which StockHolds to update
     */
    where?: StockHoldWhereInput
    /**
     * Limit how many StockHolds to update.
     */
    limit?: number
  }

  /**
   * StockHold updateManyAndReturn
   */
  export type StockHoldUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * The data used to update StockHolds.
     */
    data: XOR<StockHoldUpdateManyMutationInput, StockHoldUncheckedUpdateManyInput>
    /**
     * Filter which StockHolds to update
     */
    where?: StockHoldWhereInput
    /**
     * Limit how many StockHolds to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * StockHold upsert
   */
  export type StockHoldUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * The filter to search for the StockHold to update in case it exists.
     */
    where: StockHoldWhereUniqueInput
    /**
     * In case the StockHold found by the `where` argument doesn't exist, create a new StockHold with this data.
     */
    create: XOR<StockHoldCreateInput, StockHoldUncheckedCreateInput>
    /**
     * In case the StockHold was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StockHoldUpdateInput, StockHoldUncheckedUpdateInput>
  }

  /**
   * StockHold delete
   */
  export type StockHoldDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
    /**
     * Filter which StockHold to delete.
     */
    where: StockHoldWhereUniqueInput
  }

  /**
   * StockHold deleteMany
   */
  export type StockHoldDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StockHolds to delete
     */
    where?: StockHoldWhereInput
    /**
     * Limit how many StockHolds to delete.
     */
    limit?: number
  }

  /**
   * StockHold without action
   */
  export type StockHoldDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StockHold
     */
    select?: StockHoldSelect<ExtArgs> | null
    /**
     * Omit specific fields from the StockHold
     */
    omit?: StockHoldOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StockHoldInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    phoneNumber: string | null
    instagramHandle: string | null
    firebaseUid: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    phoneNumber: string | null
    instagramHandle: string | null
    firebaseUid: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    name: number
    phoneNumber: number
    instagramHandle: number
    firebaseUid: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    phoneNumber?: true
    instagramHandle?: true
    firebaseUid?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    phoneNumber?: true
    instagramHandle?: true
    firebaseUid?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    phoneNumber?: true
    instagramHandle?: true
    firebaseUid?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    name: string | null
    phoneNumber: string | null
    instagramHandle: string | null
    firebaseUid: string | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    phoneNumber?: boolean
    instagramHandle?: boolean
    firebaseUid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    Order?: boolean | User$OrderArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    phoneNumber?: boolean
    instagramHandle?: boolean
    firebaseUid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    phoneNumber?: boolean
    instagramHandle?: boolean
    firebaseUid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    phoneNumber?: boolean
    instagramHandle?: boolean
    firebaseUid?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "name" | "phoneNumber" | "instagramHandle" | "firebaseUid" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | User$OrderArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      Order: Prisma.$OrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      name: string | null
      phoneNumber: string | null
      instagramHandle: string | null
      firebaseUid: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Order<T extends User$OrderArgs<ExtArgs> = {}>(args?: Subset<T, User$OrderArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly phoneNumber: FieldRef<"User", 'String'>
    readonly instagramHandle: FieldRef<"User", 'String'>
    readonly firebaseUid: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.Order
   */
  export type User$OrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    cursor?: OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model WebhookLog
   */

  export type AggregateWebhookLog = {
    _count: WebhookLogCountAggregateOutputType | null
    _min: WebhookLogMinAggregateOutputType | null
    _max: WebhookLogMaxAggregateOutputType | null
  }

  export type WebhookLogMinAggregateOutputType = {
    id: string | null
    paymentIntentId: string | null
    eventType: string | null
    processedAt: Date | null
    orderId: string | null
  }

  export type WebhookLogMaxAggregateOutputType = {
    id: string | null
    paymentIntentId: string | null
    eventType: string | null
    processedAt: Date | null
    orderId: string | null
  }

  export type WebhookLogCountAggregateOutputType = {
    id: number
    paymentIntentId: number
    eventType: number
    processedAt: number
    orderId: number
    _all: number
  }


  export type WebhookLogMinAggregateInputType = {
    id?: true
    paymentIntentId?: true
    eventType?: true
    processedAt?: true
    orderId?: true
  }

  export type WebhookLogMaxAggregateInputType = {
    id?: true
    paymentIntentId?: true
    eventType?: true
    processedAt?: true
    orderId?: true
  }

  export type WebhookLogCountAggregateInputType = {
    id?: true
    paymentIntentId?: true
    eventType?: true
    processedAt?: true
    orderId?: true
    _all?: true
  }

  export type WebhookLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookLog to aggregate.
     */
    where?: WebhookLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookLogs to fetch.
     */
    orderBy?: WebhookLogOrderByWithRelationInput | WebhookLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebhookLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WebhookLogs
    **/
    _count?: true | WebhookLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebhookLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebhookLogMaxAggregateInputType
  }

  export type GetWebhookLogAggregateType<T extends WebhookLogAggregateArgs> = {
        [P in keyof T & keyof AggregateWebhookLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebhookLog[P]>
      : GetScalarType<T[P], AggregateWebhookLog[P]>
  }




  export type WebhookLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookLogWhereInput
    orderBy?: WebhookLogOrderByWithAggregationInput | WebhookLogOrderByWithAggregationInput[]
    by: WebhookLogScalarFieldEnum[] | WebhookLogScalarFieldEnum
    having?: WebhookLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebhookLogCountAggregateInputType | true
    _min?: WebhookLogMinAggregateInputType
    _max?: WebhookLogMaxAggregateInputType
  }

  export type WebhookLogGroupByOutputType = {
    id: string
    paymentIntentId: string
    eventType: string
    processedAt: Date
    orderId: string | null
    _count: WebhookLogCountAggregateOutputType | null
    _min: WebhookLogMinAggregateOutputType | null
    _max: WebhookLogMaxAggregateOutputType | null
  }

  type GetWebhookLogGroupByPayload<T extends WebhookLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebhookLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebhookLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebhookLogGroupByOutputType[P]>
            : GetScalarType<T[P], WebhookLogGroupByOutputType[P]>
        }
      >
    >


  export type WebhookLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentIntentId?: boolean
    eventType?: boolean
    processedAt?: boolean
    orderId?: boolean
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }, ExtArgs["result"]["webhookLog"]>

  export type WebhookLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentIntentId?: boolean
    eventType?: boolean
    processedAt?: boolean
    orderId?: boolean
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }, ExtArgs["result"]["webhookLog"]>

  export type WebhookLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    paymentIntentId?: boolean
    eventType?: boolean
    processedAt?: boolean
    orderId?: boolean
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }, ExtArgs["result"]["webhookLog"]>

  export type WebhookLogSelectScalar = {
    id?: boolean
    paymentIntentId?: boolean
    eventType?: boolean
    processedAt?: boolean
    orderId?: boolean
  }

  export type WebhookLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "paymentIntentId" | "eventType" | "processedAt" | "orderId", ExtArgs["result"]["webhookLog"]>
  export type WebhookLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }
  export type WebhookLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }
  export type WebhookLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Order?: boolean | WebhookLog$OrderArgs<ExtArgs>
  }

  export type $WebhookLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WebhookLog"
    objects: {
      Order: Prisma.$OrderPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      paymentIntentId: string
      eventType: string
      processedAt: Date
      orderId: string | null
    }, ExtArgs["result"]["webhookLog"]>
    composites: {}
  }

  type WebhookLogGetPayload<S extends boolean | null | undefined | WebhookLogDefaultArgs> = $Result.GetResult<Prisma.$WebhookLogPayload, S>

  type WebhookLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebhookLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebhookLogCountAggregateInputType | true
    }

  export interface WebhookLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WebhookLog'], meta: { name: 'WebhookLog' } }
    /**
     * Find zero or one WebhookLog that matches the filter.
     * @param {WebhookLogFindUniqueArgs} args - Arguments to find a WebhookLog
     * @example
     * // Get one WebhookLog
     * const webhookLog = await prisma.webhookLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebhookLogFindUniqueArgs>(args: SelectSubset<T, WebhookLogFindUniqueArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WebhookLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebhookLogFindUniqueOrThrowArgs} args - Arguments to find a WebhookLog
     * @example
     * // Get one WebhookLog
     * const webhookLog = await prisma.webhookLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebhookLogFindUniqueOrThrowArgs>(args: SelectSubset<T, WebhookLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogFindFirstArgs} args - Arguments to find a WebhookLog
     * @example
     * // Get one WebhookLog
     * const webhookLog = await prisma.webhookLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebhookLogFindFirstArgs>(args?: SelectSubset<T, WebhookLogFindFirstArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogFindFirstOrThrowArgs} args - Arguments to find a WebhookLog
     * @example
     * // Get one WebhookLog
     * const webhookLog = await prisma.webhookLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebhookLogFindFirstOrThrowArgs>(args?: SelectSubset<T, WebhookLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WebhookLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WebhookLogs
     * const webhookLogs = await prisma.webhookLog.findMany()
     * 
     * // Get first 10 WebhookLogs
     * const webhookLogs = await prisma.webhookLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const webhookLogWithIdOnly = await prisma.webhookLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebhookLogFindManyArgs>(args?: SelectSubset<T, WebhookLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WebhookLog.
     * @param {WebhookLogCreateArgs} args - Arguments to create a WebhookLog.
     * @example
     * // Create one WebhookLog
     * const WebhookLog = await prisma.webhookLog.create({
     *   data: {
     *     // ... data to create a WebhookLog
     *   }
     * })
     * 
     */
    create<T extends WebhookLogCreateArgs>(args: SelectSubset<T, WebhookLogCreateArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WebhookLogs.
     * @param {WebhookLogCreateManyArgs} args - Arguments to create many WebhookLogs.
     * @example
     * // Create many WebhookLogs
     * const webhookLog = await prisma.webhookLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebhookLogCreateManyArgs>(args?: SelectSubset<T, WebhookLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WebhookLogs and returns the data saved in the database.
     * @param {WebhookLogCreateManyAndReturnArgs} args - Arguments to create many WebhookLogs.
     * @example
     * // Create many WebhookLogs
     * const webhookLog = await prisma.webhookLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WebhookLogs and only return the `id`
     * const webhookLogWithIdOnly = await prisma.webhookLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebhookLogCreateManyAndReturnArgs>(args?: SelectSubset<T, WebhookLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WebhookLog.
     * @param {WebhookLogDeleteArgs} args - Arguments to delete one WebhookLog.
     * @example
     * // Delete one WebhookLog
     * const WebhookLog = await prisma.webhookLog.delete({
     *   where: {
     *     // ... filter to delete one WebhookLog
     *   }
     * })
     * 
     */
    delete<T extends WebhookLogDeleteArgs>(args: SelectSubset<T, WebhookLogDeleteArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WebhookLog.
     * @param {WebhookLogUpdateArgs} args - Arguments to update one WebhookLog.
     * @example
     * // Update one WebhookLog
     * const webhookLog = await prisma.webhookLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebhookLogUpdateArgs>(args: SelectSubset<T, WebhookLogUpdateArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WebhookLogs.
     * @param {WebhookLogDeleteManyArgs} args - Arguments to filter WebhookLogs to delete.
     * @example
     * // Delete a few WebhookLogs
     * const { count } = await prisma.webhookLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebhookLogDeleteManyArgs>(args?: SelectSubset<T, WebhookLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WebhookLogs
     * const webhookLog = await prisma.webhookLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebhookLogUpdateManyArgs>(args: SelectSubset<T, WebhookLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookLogs and returns the data updated in the database.
     * @param {WebhookLogUpdateManyAndReturnArgs} args - Arguments to update many WebhookLogs.
     * @example
     * // Update many WebhookLogs
     * const webhookLog = await prisma.webhookLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WebhookLogs and only return the `id`
     * const webhookLogWithIdOnly = await prisma.webhookLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends WebhookLogUpdateManyAndReturnArgs>(args: SelectSubset<T, WebhookLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WebhookLog.
     * @param {WebhookLogUpsertArgs} args - Arguments to update or create a WebhookLog.
     * @example
     * // Update or create a WebhookLog
     * const webhookLog = await prisma.webhookLog.upsert({
     *   create: {
     *     // ... data to create a WebhookLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WebhookLog we want to update
     *   }
     * })
     */
    upsert<T extends WebhookLogUpsertArgs>(args: SelectSubset<T, WebhookLogUpsertArgs<ExtArgs>>): Prisma__WebhookLogClient<$Result.GetResult<Prisma.$WebhookLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WebhookLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogCountArgs} args - Arguments to filter WebhookLogs to count.
     * @example
     * // Count the number of WebhookLogs
     * const count = await prisma.webhookLog.count({
     *   where: {
     *     // ... the filter for the WebhookLogs we want to count
     *   }
     * })
    **/
    count<T extends WebhookLogCountArgs>(
      args?: Subset<T, WebhookLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebhookLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WebhookLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends WebhookLogAggregateArgs>(args: Subset<T, WebhookLogAggregateArgs>): Prisma.PrismaPromise<GetWebhookLogAggregateType<T>>

    /**
     * Group by WebhookLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookLogGroupByArgs} args - Group by arguments.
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
      T extends WebhookLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebhookLogGroupByArgs['orderBy'] }
        : { orderBy?: WebhookLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, WebhookLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebhookLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WebhookLog model
   */
  readonly fields: WebhookLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WebhookLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebhookLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Order<T extends WebhookLog$OrderArgs<ExtArgs> = {}>(args?: Subset<T, WebhookLog$OrderArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the WebhookLog model
   */
  interface WebhookLogFieldRefs {
    readonly id: FieldRef<"WebhookLog", 'String'>
    readonly paymentIntentId: FieldRef<"WebhookLog", 'String'>
    readonly eventType: FieldRef<"WebhookLog", 'String'>
    readonly processedAt: FieldRef<"WebhookLog", 'DateTime'>
    readonly orderId: FieldRef<"WebhookLog", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WebhookLog findUnique
   */
  export type WebhookLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter, which WebhookLog to fetch.
     */
    where: WebhookLogWhereUniqueInput
  }

  /**
   * WebhookLog findUniqueOrThrow
   */
  export type WebhookLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter, which WebhookLog to fetch.
     */
    where: WebhookLogWhereUniqueInput
  }

  /**
   * WebhookLog findFirst
   */
  export type WebhookLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter, which WebhookLog to fetch.
     */
    where?: WebhookLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookLogs to fetch.
     */
    orderBy?: WebhookLogOrderByWithRelationInput | WebhookLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookLogs.
     */
    cursor?: WebhookLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookLogs.
     */
    distinct?: WebhookLogScalarFieldEnum | WebhookLogScalarFieldEnum[]
  }

  /**
   * WebhookLog findFirstOrThrow
   */
  export type WebhookLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter, which WebhookLog to fetch.
     */
    where?: WebhookLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookLogs to fetch.
     */
    orderBy?: WebhookLogOrderByWithRelationInput | WebhookLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookLogs.
     */
    cursor?: WebhookLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookLogs.
     */
    distinct?: WebhookLogScalarFieldEnum | WebhookLogScalarFieldEnum[]
  }

  /**
   * WebhookLog findMany
   */
  export type WebhookLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter, which WebhookLogs to fetch.
     */
    where?: WebhookLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookLogs to fetch.
     */
    orderBy?: WebhookLogOrderByWithRelationInput | WebhookLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WebhookLogs.
     */
    cursor?: WebhookLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookLogs.
     */
    skip?: number
    distinct?: WebhookLogScalarFieldEnum | WebhookLogScalarFieldEnum[]
  }

  /**
   * WebhookLog create
   */
  export type WebhookLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * The data needed to create a WebhookLog.
     */
    data: XOR<WebhookLogCreateInput, WebhookLogUncheckedCreateInput>
  }

  /**
   * WebhookLog createMany
   */
  export type WebhookLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WebhookLogs.
     */
    data: WebhookLogCreateManyInput | WebhookLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookLog createManyAndReturn
   */
  export type WebhookLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * The data used to create many WebhookLogs.
     */
    data: WebhookLogCreateManyInput | WebhookLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WebhookLog update
   */
  export type WebhookLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * The data needed to update a WebhookLog.
     */
    data: XOR<WebhookLogUpdateInput, WebhookLogUncheckedUpdateInput>
    /**
     * Choose, which WebhookLog to update.
     */
    where: WebhookLogWhereUniqueInput
  }

  /**
   * WebhookLog updateMany
   */
  export type WebhookLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WebhookLogs.
     */
    data: XOR<WebhookLogUpdateManyMutationInput, WebhookLogUncheckedUpdateManyInput>
    /**
     * Filter which WebhookLogs to update
     */
    where?: WebhookLogWhereInput
    /**
     * Limit how many WebhookLogs to update.
     */
    limit?: number
  }

  /**
   * WebhookLog updateManyAndReturn
   */
  export type WebhookLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * The data used to update WebhookLogs.
     */
    data: XOR<WebhookLogUpdateManyMutationInput, WebhookLogUncheckedUpdateManyInput>
    /**
     * Filter which WebhookLogs to update
     */
    where?: WebhookLogWhereInput
    /**
     * Limit how many WebhookLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WebhookLog upsert
   */
  export type WebhookLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * The filter to search for the WebhookLog to update in case it exists.
     */
    where: WebhookLogWhereUniqueInput
    /**
     * In case the WebhookLog found by the `where` argument doesn't exist, create a new WebhookLog with this data.
     */
    create: XOR<WebhookLogCreateInput, WebhookLogUncheckedCreateInput>
    /**
     * In case the WebhookLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebhookLogUpdateInput, WebhookLogUncheckedUpdateInput>
  }

  /**
   * WebhookLog delete
   */
  export type WebhookLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
    /**
     * Filter which WebhookLog to delete.
     */
    where: WebhookLogWhereUniqueInput
  }

  /**
   * WebhookLog deleteMany
   */
  export type WebhookLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookLogs to delete
     */
    where?: WebhookLogWhereInput
    /**
     * Limit how many WebhookLogs to delete.
     */
    limit?: number
  }

  /**
   * WebhookLog.Order
   */
  export type WebhookLog$OrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
  }

  /**
   * WebhookLog without action
   */
  export type WebhookLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookLog
     */
    select?: WebhookLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookLog
     */
    omit?: WebhookLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookLogInclude<ExtArgs> | null
  }


  /**
   * Model ProductArchive
   */

  export type AggregateProductArchive = {
    _count: ProductArchiveCountAggregateOutputType | null
    _min: ProductArchiveMinAggregateOutputType | null
    _max: ProductArchiveMaxAggregateOutputType | null
  }

  export type ProductArchiveMinAggregateOutputType = {
    id: string | null
    productId: string | null
    scope: string | null
    archivedAt: Date | null
    archivedBy: string | null
    restoredAt: Date | null
    restoredBy: string | null
  }

  export type ProductArchiveMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    scope: string | null
    archivedAt: Date | null
    archivedBy: string | null
    restoredAt: Date | null
    restoredBy: string | null
  }

  export type ProductArchiveCountAggregateOutputType = {
    id: number
    productId: number
    scope: number
    snapshot: number
    archivedAt: number
    archivedBy: number
    restoredAt: number
    restoredBy: number
    _all: number
  }


  export type ProductArchiveMinAggregateInputType = {
    id?: true
    productId?: true
    scope?: true
    archivedAt?: true
    archivedBy?: true
    restoredAt?: true
    restoredBy?: true
  }

  export type ProductArchiveMaxAggregateInputType = {
    id?: true
    productId?: true
    scope?: true
    archivedAt?: true
    archivedBy?: true
    restoredAt?: true
    restoredBy?: true
  }

  export type ProductArchiveCountAggregateInputType = {
    id?: true
    productId?: true
    scope?: true
    snapshot?: true
    archivedAt?: true
    archivedBy?: true
    restoredAt?: true
    restoredBy?: true
    _all?: true
  }

  export type ProductArchiveAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductArchive to aggregate.
     */
    where?: ProductArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductArchives to fetch.
     */
    orderBy?: ProductArchiveOrderByWithRelationInput | ProductArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductArchives
    **/
    _count?: true | ProductArchiveCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductArchiveMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductArchiveMaxAggregateInputType
  }

  export type GetProductArchiveAggregateType<T extends ProductArchiveAggregateArgs> = {
        [P in keyof T & keyof AggregateProductArchive]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductArchive[P]>
      : GetScalarType<T[P], AggregateProductArchive[P]>
  }




  export type ProductArchiveGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductArchiveWhereInput
    orderBy?: ProductArchiveOrderByWithAggregationInput | ProductArchiveOrderByWithAggregationInput[]
    by: ProductArchiveScalarFieldEnum[] | ProductArchiveScalarFieldEnum
    having?: ProductArchiveScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductArchiveCountAggregateInputType | true
    _min?: ProductArchiveMinAggregateInputType
    _max?: ProductArchiveMaxAggregateInputType
  }

  export type ProductArchiveGroupByOutputType = {
    id: string
    productId: string
    scope: string
    snapshot: JsonValue
    archivedAt: Date
    archivedBy: string | null
    restoredAt: Date | null
    restoredBy: string | null
    _count: ProductArchiveCountAggregateOutputType | null
    _min: ProductArchiveMinAggregateOutputType | null
    _max: ProductArchiveMaxAggregateOutputType | null
  }

  type GetProductArchiveGroupByPayload<T extends ProductArchiveGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductArchiveGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductArchiveGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductArchiveGroupByOutputType[P]>
            : GetScalarType<T[P], ProductArchiveGroupByOutputType[P]>
        }
      >
    >


  export type ProductArchiveSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    scope?: boolean
    snapshot?: boolean
    archivedAt?: boolean
    archivedBy?: boolean
    restoredAt?: boolean
    restoredBy?: boolean
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productArchive"]>

  export type ProductArchiveSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    scope?: boolean
    snapshot?: boolean
    archivedAt?: boolean
    archivedBy?: boolean
    restoredAt?: boolean
    restoredBy?: boolean
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productArchive"]>

  export type ProductArchiveSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    scope?: boolean
    snapshot?: boolean
    archivedAt?: boolean
    archivedBy?: boolean
    restoredAt?: boolean
    restoredBy?: boolean
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productArchive"]>

  export type ProductArchiveSelectScalar = {
    id?: boolean
    productId?: boolean
    scope?: boolean
    snapshot?: boolean
    archivedAt?: boolean
    archivedBy?: boolean
    restoredAt?: boolean
    restoredBy?: boolean
  }

  export type ProductArchiveOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "scope" | "snapshot" | "archivedAt" | "archivedBy" | "restoredAt" | "restoredBy", ExtArgs["result"]["productArchive"]>
  export type ProductArchiveInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductArchiveIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductArchiveIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductArchivePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductArchive"
    objects: {
      Product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      /**
       * "pos" (POS only) or "everywhere" (POS and online store)
       */
      scope: string
      /**
       * Name, slug, price and each variant's stock when it was removed
       */
      snapshot: Prisma.JsonValue
      archivedAt: Date
      archivedBy: string | null
      restoredAt: Date | null
      restoredBy: string | null
    }, ExtArgs["result"]["productArchive"]>
    composites: {}
  }

  type ProductArchiveGetPayload<S extends boolean | null | undefined | ProductArchiveDefaultArgs> = $Result.GetResult<Prisma.$ProductArchivePayload, S>

  type ProductArchiveCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductArchiveFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductArchiveCountAggregateInputType | true
    }

  export interface ProductArchiveDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductArchive'], meta: { name: 'ProductArchive' } }
    /**
     * Find zero or one ProductArchive that matches the filter.
     * @param {ProductArchiveFindUniqueArgs} args - Arguments to find a ProductArchive
     * @example
     * // Get one ProductArchive
     * const productArchive = await prisma.productArchive.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductArchiveFindUniqueArgs>(args: SelectSubset<T, ProductArchiveFindUniqueArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductArchive that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductArchiveFindUniqueOrThrowArgs} args - Arguments to find a ProductArchive
     * @example
     * // Get one ProductArchive
     * const productArchive = await prisma.productArchive.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductArchiveFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductArchiveFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductArchive that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveFindFirstArgs} args - Arguments to find a ProductArchive
     * @example
     * // Get one ProductArchive
     * const productArchive = await prisma.productArchive.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductArchiveFindFirstArgs>(args?: SelectSubset<T, ProductArchiveFindFirstArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductArchive that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveFindFirstOrThrowArgs} args - Arguments to find a ProductArchive
     * @example
     * // Get one ProductArchive
     * const productArchive = await prisma.productArchive.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductArchiveFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductArchiveFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductArchives that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductArchives
     * const productArchives = await prisma.productArchive.findMany()
     * 
     * // Get first 10 ProductArchives
     * const productArchives = await prisma.productArchive.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productArchiveWithIdOnly = await prisma.productArchive.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductArchiveFindManyArgs>(args?: SelectSubset<T, ProductArchiveFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductArchive.
     * @param {ProductArchiveCreateArgs} args - Arguments to create a ProductArchive.
     * @example
     * // Create one ProductArchive
     * const ProductArchive = await prisma.productArchive.create({
     *   data: {
     *     // ... data to create a ProductArchive
     *   }
     * })
     * 
     */
    create<T extends ProductArchiveCreateArgs>(args: SelectSubset<T, ProductArchiveCreateArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductArchives.
     * @param {ProductArchiveCreateManyArgs} args - Arguments to create many ProductArchives.
     * @example
     * // Create many ProductArchives
     * const productArchive = await prisma.productArchive.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductArchiveCreateManyArgs>(args?: SelectSubset<T, ProductArchiveCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductArchives and returns the data saved in the database.
     * @param {ProductArchiveCreateManyAndReturnArgs} args - Arguments to create many ProductArchives.
     * @example
     * // Create many ProductArchives
     * const productArchive = await prisma.productArchive.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductArchives and only return the `id`
     * const productArchiveWithIdOnly = await prisma.productArchive.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductArchiveCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductArchiveCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductArchive.
     * @param {ProductArchiveDeleteArgs} args - Arguments to delete one ProductArchive.
     * @example
     * // Delete one ProductArchive
     * const ProductArchive = await prisma.productArchive.delete({
     *   where: {
     *     // ... filter to delete one ProductArchive
     *   }
     * })
     * 
     */
    delete<T extends ProductArchiveDeleteArgs>(args: SelectSubset<T, ProductArchiveDeleteArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductArchive.
     * @param {ProductArchiveUpdateArgs} args - Arguments to update one ProductArchive.
     * @example
     * // Update one ProductArchive
     * const productArchive = await prisma.productArchive.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductArchiveUpdateArgs>(args: SelectSubset<T, ProductArchiveUpdateArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductArchives.
     * @param {ProductArchiveDeleteManyArgs} args - Arguments to filter ProductArchives to delete.
     * @example
     * // Delete a few ProductArchives
     * const { count } = await prisma.productArchive.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductArchiveDeleteManyArgs>(args?: SelectSubset<T, ProductArchiveDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductArchives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductArchives
     * const productArchive = await prisma.productArchive.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductArchiveUpdateManyArgs>(args: SelectSubset<T, ProductArchiveUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductArchives and returns the data updated in the database.
     * @param {ProductArchiveUpdateManyAndReturnArgs} args - Arguments to update many ProductArchives.
     * @example
     * // Update many ProductArchives
     * const productArchive = await prisma.productArchive.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductArchives and only return the `id`
     * const productArchiveWithIdOnly = await prisma.productArchive.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProductArchiveUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductArchiveUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductArchive.
     * @param {ProductArchiveUpsertArgs} args - Arguments to update or create a ProductArchive.
     * @example
     * // Update or create a ProductArchive
     * const productArchive = await prisma.productArchive.upsert({
     *   create: {
     *     // ... data to create a ProductArchive
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductArchive we want to update
     *   }
     * })
     */
    upsert<T extends ProductArchiveUpsertArgs>(args: SelectSubset<T, ProductArchiveUpsertArgs<ExtArgs>>): Prisma__ProductArchiveClient<$Result.GetResult<Prisma.$ProductArchivePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductArchives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveCountArgs} args - Arguments to filter ProductArchives to count.
     * @example
     * // Count the number of ProductArchives
     * const count = await prisma.productArchive.count({
     *   where: {
     *     // ... the filter for the ProductArchives we want to count
     *   }
     * })
    **/
    count<T extends ProductArchiveCountArgs>(
      args?: Subset<T, ProductArchiveCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductArchiveCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductArchive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProductArchiveAggregateArgs>(args: Subset<T, ProductArchiveAggregateArgs>): Prisma.PrismaPromise<GetProductArchiveAggregateType<T>>

    /**
     * Group by ProductArchive.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductArchiveGroupByArgs} args - Group by arguments.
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
      T extends ProductArchiveGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductArchiveGroupByArgs['orderBy'] }
        : { orderBy?: ProductArchiveGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProductArchiveGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductArchiveGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductArchive model
   */
  readonly fields: ProductArchiveFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductArchive.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductArchiveClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ProductArchive model
   */
  interface ProductArchiveFieldRefs {
    readonly id: FieldRef<"ProductArchive", 'String'>
    readonly productId: FieldRef<"ProductArchive", 'String'>
    readonly scope: FieldRef<"ProductArchive", 'String'>
    readonly snapshot: FieldRef<"ProductArchive", 'Json'>
    readonly archivedAt: FieldRef<"ProductArchive", 'DateTime'>
    readonly archivedBy: FieldRef<"ProductArchive", 'String'>
    readonly restoredAt: FieldRef<"ProductArchive", 'DateTime'>
    readonly restoredBy: FieldRef<"ProductArchive", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ProductArchive findUnique
   */
  export type ProductArchiveFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter, which ProductArchive to fetch.
     */
    where: ProductArchiveWhereUniqueInput
  }

  /**
   * ProductArchive findUniqueOrThrow
   */
  export type ProductArchiveFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter, which ProductArchive to fetch.
     */
    where: ProductArchiveWhereUniqueInput
  }

  /**
   * ProductArchive findFirst
   */
  export type ProductArchiveFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter, which ProductArchive to fetch.
     */
    where?: ProductArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductArchives to fetch.
     */
    orderBy?: ProductArchiveOrderByWithRelationInput | ProductArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductArchives.
     */
    cursor?: ProductArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductArchives.
     */
    distinct?: ProductArchiveScalarFieldEnum | ProductArchiveScalarFieldEnum[]
  }

  /**
   * ProductArchive findFirstOrThrow
   */
  export type ProductArchiveFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter, which ProductArchive to fetch.
     */
    where?: ProductArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductArchives to fetch.
     */
    orderBy?: ProductArchiveOrderByWithRelationInput | ProductArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductArchives.
     */
    cursor?: ProductArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductArchives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductArchives.
     */
    distinct?: ProductArchiveScalarFieldEnum | ProductArchiveScalarFieldEnum[]
  }

  /**
   * ProductArchive findMany
   */
  export type ProductArchiveFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter, which ProductArchives to fetch.
     */
    where?: ProductArchiveWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductArchives to fetch.
     */
    orderBy?: ProductArchiveOrderByWithRelationInput | ProductArchiveOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductArchives.
     */
    cursor?: ProductArchiveWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductArchives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductArchives.
     */
    skip?: number
    distinct?: ProductArchiveScalarFieldEnum | ProductArchiveScalarFieldEnum[]
  }

  /**
   * ProductArchive create
   */
  export type ProductArchiveCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductArchive.
     */
    data: XOR<ProductArchiveCreateInput, ProductArchiveUncheckedCreateInput>
  }

  /**
   * ProductArchive createMany
   */
  export type ProductArchiveCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductArchives.
     */
    data: ProductArchiveCreateManyInput | ProductArchiveCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductArchive createManyAndReturn
   */
  export type ProductArchiveCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * The data used to create many ProductArchives.
     */
    data: ProductArchiveCreateManyInput | ProductArchiveCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductArchive update
   */
  export type ProductArchiveUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductArchive.
     */
    data: XOR<ProductArchiveUpdateInput, ProductArchiveUncheckedUpdateInput>
    /**
     * Choose, which ProductArchive to update.
     */
    where: ProductArchiveWhereUniqueInput
  }

  /**
   * ProductArchive updateMany
   */
  export type ProductArchiveUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductArchives.
     */
    data: XOR<ProductArchiveUpdateManyMutationInput, ProductArchiveUncheckedUpdateManyInput>
    /**
     * Filter which ProductArchives to update
     */
    where?: ProductArchiveWhereInput
    /**
     * Limit how many ProductArchives to update.
     */
    limit?: number
  }

  /**
   * ProductArchive updateManyAndReturn
   */
  export type ProductArchiveUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * The data used to update ProductArchives.
     */
    data: XOR<ProductArchiveUpdateManyMutationInput, ProductArchiveUncheckedUpdateManyInput>
    /**
     * Filter which ProductArchives to update
     */
    where?: ProductArchiveWhereInput
    /**
     * Limit how many ProductArchives to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductArchive upsert
   */
  export type ProductArchiveUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductArchive to update in case it exists.
     */
    where: ProductArchiveWhereUniqueInput
    /**
     * In case the ProductArchive found by the `where` argument doesn't exist, create a new ProductArchive with this data.
     */
    create: XOR<ProductArchiveCreateInput, ProductArchiveUncheckedCreateInput>
    /**
     * In case the ProductArchive was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductArchiveUpdateInput, ProductArchiveUncheckedUpdateInput>
  }

  /**
   * ProductArchive delete
   */
  export type ProductArchiveDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
    /**
     * Filter which ProductArchive to delete.
     */
    where: ProductArchiveWhereUniqueInput
  }

  /**
   * ProductArchive deleteMany
   */
  export type ProductArchiveDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductArchives to delete
     */
    where?: ProductArchiveWhereInput
    /**
     * Limit how many ProductArchives to delete.
     */
    limit?: number
  }

  /**
   * ProductArchive without action
   */
  export type ProductArchiveDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductArchive
     */
    select?: ProductArchiveSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductArchive
     */
    omit?: ProductArchiveOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductArchiveInclude<ExtArgs> | null
  }


  /**
   * Model PosLoginGuard
   */

  export type AggregatePosLoginGuard = {
    _count: PosLoginGuardCountAggregateOutputType | null
    _avg: PosLoginGuardAvgAggregateOutputType | null
    _sum: PosLoginGuardSumAggregateOutputType | null
    _min: PosLoginGuardMinAggregateOutputType | null
    _max: PosLoginGuardMaxAggregateOutputType | null
  }

  export type PosLoginGuardAvgAggregateOutputType = {
    failures: number | null
  }

  export type PosLoginGuardSumAggregateOutputType = {
    failures: number | null
  }

  export type PosLoginGuardMinAggregateOutputType = {
    key: string | null
    failures: number | null
    windowStart: Date | null
    lockedUntil: Date | null
  }

  export type PosLoginGuardMaxAggregateOutputType = {
    key: string | null
    failures: number | null
    windowStart: Date | null
    lockedUntil: Date | null
  }

  export type PosLoginGuardCountAggregateOutputType = {
    key: number
    failures: number
    windowStart: number
    lockedUntil: number
    _all: number
  }


  export type PosLoginGuardAvgAggregateInputType = {
    failures?: true
  }

  export type PosLoginGuardSumAggregateInputType = {
    failures?: true
  }

  export type PosLoginGuardMinAggregateInputType = {
    key?: true
    failures?: true
    windowStart?: true
    lockedUntil?: true
  }

  export type PosLoginGuardMaxAggregateInputType = {
    key?: true
    failures?: true
    windowStart?: true
    lockedUntil?: true
  }

  export type PosLoginGuardCountAggregateInputType = {
    key?: true
    failures?: true
    windowStart?: true
    lockedUntil?: true
    _all?: true
  }

  export type PosLoginGuardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosLoginGuard to aggregate.
     */
    where?: PosLoginGuardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosLoginGuards to fetch.
     */
    orderBy?: PosLoginGuardOrderByWithRelationInput | PosLoginGuardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PosLoginGuardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosLoginGuards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosLoginGuards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PosLoginGuards
    **/
    _count?: true | PosLoginGuardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PosLoginGuardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PosLoginGuardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PosLoginGuardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PosLoginGuardMaxAggregateInputType
  }

  export type GetPosLoginGuardAggregateType<T extends PosLoginGuardAggregateArgs> = {
        [P in keyof T & keyof AggregatePosLoginGuard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePosLoginGuard[P]>
      : GetScalarType<T[P], AggregatePosLoginGuard[P]>
  }




  export type PosLoginGuardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PosLoginGuardWhereInput
    orderBy?: PosLoginGuardOrderByWithAggregationInput | PosLoginGuardOrderByWithAggregationInput[]
    by: PosLoginGuardScalarFieldEnum[] | PosLoginGuardScalarFieldEnum
    having?: PosLoginGuardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PosLoginGuardCountAggregateInputType | true
    _avg?: PosLoginGuardAvgAggregateInputType
    _sum?: PosLoginGuardSumAggregateInputType
    _min?: PosLoginGuardMinAggregateInputType
    _max?: PosLoginGuardMaxAggregateInputType
  }

  export type PosLoginGuardGroupByOutputType = {
    key: string
    failures: number
    windowStart: Date
    lockedUntil: Date | null
    _count: PosLoginGuardCountAggregateOutputType | null
    _avg: PosLoginGuardAvgAggregateOutputType | null
    _sum: PosLoginGuardSumAggregateOutputType | null
    _min: PosLoginGuardMinAggregateOutputType | null
    _max: PosLoginGuardMaxAggregateOutputType | null
  }

  type GetPosLoginGuardGroupByPayload<T extends PosLoginGuardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PosLoginGuardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PosLoginGuardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PosLoginGuardGroupByOutputType[P]>
            : GetScalarType<T[P], PosLoginGuardGroupByOutputType[P]>
        }
      >
    >


  export type PosLoginGuardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    failures?: boolean
    windowStart?: boolean
    lockedUntil?: boolean
  }, ExtArgs["result"]["posLoginGuard"]>

  export type PosLoginGuardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    failures?: boolean
    windowStart?: boolean
    lockedUntil?: boolean
  }, ExtArgs["result"]["posLoginGuard"]>

  export type PosLoginGuardSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    failures?: boolean
    windowStart?: boolean
    lockedUntil?: boolean
  }, ExtArgs["result"]["posLoginGuard"]>

  export type PosLoginGuardSelectScalar = {
    key?: boolean
    failures?: boolean
    windowStart?: boolean
    lockedUntil?: boolean
  }

  export type PosLoginGuardOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"key" | "failures" | "windowStart" | "lockedUntil", ExtArgs["result"]["posLoginGuard"]>

  export type $PosLoginGuardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PosLoginGuard"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      key: string
      failures: number
      windowStart: Date
      lockedUntil: Date | null
    }, ExtArgs["result"]["posLoginGuard"]>
    composites: {}
  }

  type PosLoginGuardGetPayload<S extends boolean | null | undefined | PosLoginGuardDefaultArgs> = $Result.GetResult<Prisma.$PosLoginGuardPayload, S>

  type PosLoginGuardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PosLoginGuardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PosLoginGuardCountAggregateInputType | true
    }

  export interface PosLoginGuardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PosLoginGuard'], meta: { name: 'PosLoginGuard' } }
    /**
     * Find zero or one PosLoginGuard that matches the filter.
     * @param {PosLoginGuardFindUniqueArgs} args - Arguments to find a PosLoginGuard
     * @example
     * // Get one PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PosLoginGuardFindUniqueArgs>(args: SelectSubset<T, PosLoginGuardFindUniqueArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PosLoginGuard that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PosLoginGuardFindUniqueOrThrowArgs} args - Arguments to find a PosLoginGuard
     * @example
     * // Get one PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PosLoginGuardFindUniqueOrThrowArgs>(args: SelectSubset<T, PosLoginGuardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosLoginGuard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardFindFirstArgs} args - Arguments to find a PosLoginGuard
     * @example
     * // Get one PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PosLoginGuardFindFirstArgs>(args?: SelectSubset<T, PosLoginGuardFindFirstArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosLoginGuard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardFindFirstOrThrowArgs} args - Arguments to find a PosLoginGuard
     * @example
     * // Get one PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PosLoginGuardFindFirstOrThrowArgs>(args?: SelectSubset<T, PosLoginGuardFindFirstOrThrowArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PosLoginGuards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PosLoginGuards
     * const posLoginGuards = await prisma.posLoginGuard.findMany()
     * 
     * // Get first 10 PosLoginGuards
     * const posLoginGuards = await prisma.posLoginGuard.findMany({ take: 10 })
     * 
     * // Only select the `key`
     * const posLoginGuardWithKeyOnly = await prisma.posLoginGuard.findMany({ select: { key: true } })
     * 
     */
    findMany<T extends PosLoginGuardFindManyArgs>(args?: SelectSubset<T, PosLoginGuardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PosLoginGuard.
     * @param {PosLoginGuardCreateArgs} args - Arguments to create a PosLoginGuard.
     * @example
     * // Create one PosLoginGuard
     * const PosLoginGuard = await prisma.posLoginGuard.create({
     *   data: {
     *     // ... data to create a PosLoginGuard
     *   }
     * })
     * 
     */
    create<T extends PosLoginGuardCreateArgs>(args: SelectSubset<T, PosLoginGuardCreateArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PosLoginGuards.
     * @param {PosLoginGuardCreateManyArgs} args - Arguments to create many PosLoginGuards.
     * @example
     * // Create many PosLoginGuards
     * const posLoginGuard = await prisma.posLoginGuard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PosLoginGuardCreateManyArgs>(args?: SelectSubset<T, PosLoginGuardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PosLoginGuards and returns the data saved in the database.
     * @param {PosLoginGuardCreateManyAndReturnArgs} args - Arguments to create many PosLoginGuards.
     * @example
     * // Create many PosLoginGuards
     * const posLoginGuard = await prisma.posLoginGuard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PosLoginGuards and only return the `key`
     * const posLoginGuardWithKeyOnly = await prisma.posLoginGuard.createManyAndReturn({
     *   select: { key: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PosLoginGuardCreateManyAndReturnArgs>(args?: SelectSubset<T, PosLoginGuardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PosLoginGuard.
     * @param {PosLoginGuardDeleteArgs} args - Arguments to delete one PosLoginGuard.
     * @example
     * // Delete one PosLoginGuard
     * const PosLoginGuard = await prisma.posLoginGuard.delete({
     *   where: {
     *     // ... filter to delete one PosLoginGuard
     *   }
     * })
     * 
     */
    delete<T extends PosLoginGuardDeleteArgs>(args: SelectSubset<T, PosLoginGuardDeleteArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PosLoginGuard.
     * @param {PosLoginGuardUpdateArgs} args - Arguments to update one PosLoginGuard.
     * @example
     * // Update one PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PosLoginGuardUpdateArgs>(args: SelectSubset<T, PosLoginGuardUpdateArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PosLoginGuards.
     * @param {PosLoginGuardDeleteManyArgs} args - Arguments to filter PosLoginGuards to delete.
     * @example
     * // Delete a few PosLoginGuards
     * const { count } = await prisma.posLoginGuard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PosLoginGuardDeleteManyArgs>(args?: SelectSubset<T, PosLoginGuardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosLoginGuards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PosLoginGuards
     * const posLoginGuard = await prisma.posLoginGuard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PosLoginGuardUpdateManyArgs>(args: SelectSubset<T, PosLoginGuardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosLoginGuards and returns the data updated in the database.
     * @param {PosLoginGuardUpdateManyAndReturnArgs} args - Arguments to update many PosLoginGuards.
     * @example
     * // Update many PosLoginGuards
     * const posLoginGuard = await prisma.posLoginGuard.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PosLoginGuards and only return the `key`
     * const posLoginGuardWithKeyOnly = await prisma.posLoginGuard.updateManyAndReturn({
     *   select: { key: true },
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
    updateManyAndReturn<T extends PosLoginGuardUpdateManyAndReturnArgs>(args: SelectSubset<T, PosLoginGuardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PosLoginGuard.
     * @param {PosLoginGuardUpsertArgs} args - Arguments to update or create a PosLoginGuard.
     * @example
     * // Update or create a PosLoginGuard
     * const posLoginGuard = await prisma.posLoginGuard.upsert({
     *   create: {
     *     // ... data to create a PosLoginGuard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PosLoginGuard we want to update
     *   }
     * })
     */
    upsert<T extends PosLoginGuardUpsertArgs>(args: SelectSubset<T, PosLoginGuardUpsertArgs<ExtArgs>>): Prisma__PosLoginGuardClient<$Result.GetResult<Prisma.$PosLoginGuardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PosLoginGuards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardCountArgs} args - Arguments to filter PosLoginGuards to count.
     * @example
     * // Count the number of PosLoginGuards
     * const count = await prisma.posLoginGuard.count({
     *   where: {
     *     // ... the filter for the PosLoginGuards we want to count
     *   }
     * })
    **/
    count<T extends PosLoginGuardCountArgs>(
      args?: Subset<T, PosLoginGuardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PosLoginGuardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PosLoginGuard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PosLoginGuardAggregateArgs>(args: Subset<T, PosLoginGuardAggregateArgs>): Prisma.PrismaPromise<GetPosLoginGuardAggregateType<T>>

    /**
     * Group by PosLoginGuard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosLoginGuardGroupByArgs} args - Group by arguments.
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
      T extends PosLoginGuardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PosLoginGuardGroupByArgs['orderBy'] }
        : { orderBy?: PosLoginGuardGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PosLoginGuardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPosLoginGuardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PosLoginGuard model
   */
  readonly fields: PosLoginGuardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PosLoginGuard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PosLoginGuardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the PosLoginGuard model
   */
  interface PosLoginGuardFieldRefs {
    readonly key: FieldRef<"PosLoginGuard", 'String'>
    readonly failures: FieldRef<"PosLoginGuard", 'Int'>
    readonly windowStart: FieldRef<"PosLoginGuard", 'DateTime'>
    readonly lockedUntil: FieldRef<"PosLoginGuard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PosLoginGuard findUnique
   */
  export type PosLoginGuardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter, which PosLoginGuard to fetch.
     */
    where: PosLoginGuardWhereUniqueInput
  }

  /**
   * PosLoginGuard findUniqueOrThrow
   */
  export type PosLoginGuardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter, which PosLoginGuard to fetch.
     */
    where: PosLoginGuardWhereUniqueInput
  }

  /**
   * PosLoginGuard findFirst
   */
  export type PosLoginGuardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter, which PosLoginGuard to fetch.
     */
    where?: PosLoginGuardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosLoginGuards to fetch.
     */
    orderBy?: PosLoginGuardOrderByWithRelationInput | PosLoginGuardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosLoginGuards.
     */
    cursor?: PosLoginGuardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosLoginGuards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosLoginGuards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosLoginGuards.
     */
    distinct?: PosLoginGuardScalarFieldEnum | PosLoginGuardScalarFieldEnum[]
  }

  /**
   * PosLoginGuard findFirstOrThrow
   */
  export type PosLoginGuardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter, which PosLoginGuard to fetch.
     */
    where?: PosLoginGuardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosLoginGuards to fetch.
     */
    orderBy?: PosLoginGuardOrderByWithRelationInput | PosLoginGuardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosLoginGuards.
     */
    cursor?: PosLoginGuardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosLoginGuards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosLoginGuards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosLoginGuards.
     */
    distinct?: PosLoginGuardScalarFieldEnum | PosLoginGuardScalarFieldEnum[]
  }

  /**
   * PosLoginGuard findMany
   */
  export type PosLoginGuardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter, which PosLoginGuards to fetch.
     */
    where?: PosLoginGuardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosLoginGuards to fetch.
     */
    orderBy?: PosLoginGuardOrderByWithRelationInput | PosLoginGuardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PosLoginGuards.
     */
    cursor?: PosLoginGuardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosLoginGuards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosLoginGuards.
     */
    skip?: number
    distinct?: PosLoginGuardScalarFieldEnum | PosLoginGuardScalarFieldEnum[]
  }

  /**
   * PosLoginGuard create
   */
  export type PosLoginGuardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * The data needed to create a PosLoginGuard.
     */
    data: XOR<PosLoginGuardCreateInput, PosLoginGuardUncheckedCreateInput>
  }

  /**
   * PosLoginGuard createMany
   */
  export type PosLoginGuardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PosLoginGuards.
     */
    data: PosLoginGuardCreateManyInput | PosLoginGuardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosLoginGuard createManyAndReturn
   */
  export type PosLoginGuardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * The data used to create many PosLoginGuards.
     */
    data: PosLoginGuardCreateManyInput | PosLoginGuardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosLoginGuard update
   */
  export type PosLoginGuardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * The data needed to update a PosLoginGuard.
     */
    data: XOR<PosLoginGuardUpdateInput, PosLoginGuardUncheckedUpdateInput>
    /**
     * Choose, which PosLoginGuard to update.
     */
    where: PosLoginGuardWhereUniqueInput
  }

  /**
   * PosLoginGuard updateMany
   */
  export type PosLoginGuardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PosLoginGuards.
     */
    data: XOR<PosLoginGuardUpdateManyMutationInput, PosLoginGuardUncheckedUpdateManyInput>
    /**
     * Filter which PosLoginGuards to update
     */
    where?: PosLoginGuardWhereInput
    /**
     * Limit how many PosLoginGuards to update.
     */
    limit?: number
  }

  /**
   * PosLoginGuard updateManyAndReturn
   */
  export type PosLoginGuardUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * The data used to update PosLoginGuards.
     */
    data: XOR<PosLoginGuardUpdateManyMutationInput, PosLoginGuardUncheckedUpdateManyInput>
    /**
     * Filter which PosLoginGuards to update
     */
    where?: PosLoginGuardWhereInput
    /**
     * Limit how many PosLoginGuards to update.
     */
    limit?: number
  }

  /**
   * PosLoginGuard upsert
   */
  export type PosLoginGuardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * The filter to search for the PosLoginGuard to update in case it exists.
     */
    where: PosLoginGuardWhereUniqueInput
    /**
     * In case the PosLoginGuard found by the `where` argument doesn't exist, create a new PosLoginGuard with this data.
     */
    create: XOR<PosLoginGuardCreateInput, PosLoginGuardUncheckedCreateInput>
    /**
     * In case the PosLoginGuard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PosLoginGuardUpdateInput, PosLoginGuardUncheckedUpdateInput>
  }

  /**
   * PosLoginGuard delete
   */
  export type PosLoginGuardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
    /**
     * Filter which PosLoginGuard to delete.
     */
    where: PosLoginGuardWhereUniqueInput
  }

  /**
   * PosLoginGuard deleteMany
   */
  export type PosLoginGuardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosLoginGuards to delete
     */
    where?: PosLoginGuardWhereInput
    /**
     * Limit how many PosLoginGuards to delete.
     */
    limit?: number
  }

  /**
   * PosLoginGuard without action
   */
  export type PosLoginGuardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosLoginGuard
     */
    select?: PosLoginGuardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosLoginGuard
     */
    omit?: PosLoginGuardOmit<ExtArgs> | null
  }


  /**
   * Model PosPasskey
   */

  export type AggregatePosPasskey = {
    _count: PosPasskeyCountAggregateOutputType | null
    _avg: PosPasskeyAvgAggregateOutputType | null
    _sum: PosPasskeySumAggregateOutputType | null
    _min: PosPasskeyMinAggregateOutputType | null
    _max: PosPasskeyMaxAggregateOutputType | null
  }

  export type PosPasskeyAvgAggregateOutputType = {
    counter: number | null
  }

  export type PosPasskeySumAggregateOutputType = {
    counter: number | null
  }

  export type PosPasskeyMinAggregateOutputType = {
    id: string | null
    credentialId: string | null
    publicKey: Uint8Array | null
    counter: number | null
    personKey: string | null
    personName: string | null
    deviceLabel: string | null
    createdAt: Date | null
    createdBy: string | null
    lastUsedAt: Date | null
    revokedAt: Date | null
    revokedBy: string | null
  }

  export type PosPasskeyMaxAggregateOutputType = {
    id: string | null
    credentialId: string | null
    publicKey: Uint8Array | null
    counter: number | null
    personKey: string | null
    personName: string | null
    deviceLabel: string | null
    createdAt: Date | null
    createdBy: string | null
    lastUsedAt: Date | null
    revokedAt: Date | null
    revokedBy: string | null
  }

  export type PosPasskeyCountAggregateOutputType = {
    id: number
    credentialId: number
    publicKey: number
    counter: number
    transports: number
    personKey: number
    personName: number
    deviceLabel: number
    createdAt: number
    createdBy: number
    lastUsedAt: number
    revokedAt: number
    revokedBy: number
    _all: number
  }


  export type PosPasskeyAvgAggregateInputType = {
    counter?: true
  }

  export type PosPasskeySumAggregateInputType = {
    counter?: true
  }

  export type PosPasskeyMinAggregateInputType = {
    id?: true
    credentialId?: true
    publicKey?: true
    counter?: true
    personKey?: true
    personName?: true
    deviceLabel?: true
    createdAt?: true
    createdBy?: true
    lastUsedAt?: true
    revokedAt?: true
    revokedBy?: true
  }

  export type PosPasskeyMaxAggregateInputType = {
    id?: true
    credentialId?: true
    publicKey?: true
    counter?: true
    personKey?: true
    personName?: true
    deviceLabel?: true
    createdAt?: true
    createdBy?: true
    lastUsedAt?: true
    revokedAt?: true
    revokedBy?: true
  }

  export type PosPasskeyCountAggregateInputType = {
    id?: true
    credentialId?: true
    publicKey?: true
    counter?: true
    transports?: true
    personKey?: true
    personName?: true
    deviceLabel?: true
    createdAt?: true
    createdBy?: true
    lastUsedAt?: true
    revokedAt?: true
    revokedBy?: true
    _all?: true
  }

  export type PosPasskeyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosPasskey to aggregate.
     */
    where?: PosPasskeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeys to fetch.
     */
    orderBy?: PosPasskeyOrderByWithRelationInput | PosPasskeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PosPasskeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PosPasskeys
    **/
    _count?: true | PosPasskeyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PosPasskeyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PosPasskeySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PosPasskeyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PosPasskeyMaxAggregateInputType
  }

  export type GetPosPasskeyAggregateType<T extends PosPasskeyAggregateArgs> = {
        [P in keyof T & keyof AggregatePosPasskey]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePosPasskey[P]>
      : GetScalarType<T[P], AggregatePosPasskey[P]>
  }




  export type PosPasskeyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PosPasskeyWhereInput
    orderBy?: PosPasskeyOrderByWithAggregationInput | PosPasskeyOrderByWithAggregationInput[]
    by: PosPasskeyScalarFieldEnum[] | PosPasskeyScalarFieldEnum
    having?: PosPasskeyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PosPasskeyCountAggregateInputType | true
    _avg?: PosPasskeyAvgAggregateInputType
    _sum?: PosPasskeySumAggregateInputType
    _min?: PosPasskeyMinAggregateInputType
    _max?: PosPasskeyMaxAggregateInputType
  }

  export type PosPasskeyGroupByOutputType = {
    id: string
    credentialId: string
    publicKey: Uint8Array
    counter: number
    transports: string[]
    personKey: string
    personName: string
    deviceLabel: string | null
    createdAt: Date
    createdBy: string | null
    lastUsedAt: Date | null
    revokedAt: Date | null
    revokedBy: string | null
    _count: PosPasskeyCountAggregateOutputType | null
    _avg: PosPasskeyAvgAggregateOutputType | null
    _sum: PosPasskeySumAggregateOutputType | null
    _min: PosPasskeyMinAggregateOutputType | null
    _max: PosPasskeyMaxAggregateOutputType | null
  }

  type GetPosPasskeyGroupByPayload<T extends PosPasskeyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PosPasskeyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PosPasskeyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PosPasskeyGroupByOutputType[P]>
            : GetScalarType<T[P], PosPasskeyGroupByOutputType[P]>
        }
      >
    >


  export type PosPasskeySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    credentialId?: boolean
    publicKey?: boolean
    counter?: boolean
    transports?: boolean
    personKey?: boolean
    personName?: boolean
    deviceLabel?: boolean
    createdAt?: boolean
    createdBy?: boolean
    lastUsedAt?: boolean
    revokedAt?: boolean
    revokedBy?: boolean
  }, ExtArgs["result"]["posPasskey"]>

  export type PosPasskeySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    credentialId?: boolean
    publicKey?: boolean
    counter?: boolean
    transports?: boolean
    personKey?: boolean
    personName?: boolean
    deviceLabel?: boolean
    createdAt?: boolean
    createdBy?: boolean
    lastUsedAt?: boolean
    revokedAt?: boolean
    revokedBy?: boolean
  }, ExtArgs["result"]["posPasskey"]>

  export type PosPasskeySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    credentialId?: boolean
    publicKey?: boolean
    counter?: boolean
    transports?: boolean
    personKey?: boolean
    personName?: boolean
    deviceLabel?: boolean
    createdAt?: boolean
    createdBy?: boolean
    lastUsedAt?: boolean
    revokedAt?: boolean
    revokedBy?: boolean
  }, ExtArgs["result"]["posPasskey"]>

  export type PosPasskeySelectScalar = {
    id?: boolean
    credentialId?: boolean
    publicKey?: boolean
    counter?: boolean
    transports?: boolean
    personKey?: boolean
    personName?: boolean
    deviceLabel?: boolean
    createdAt?: boolean
    createdBy?: boolean
    lastUsedAt?: boolean
    revokedAt?: boolean
    revokedBy?: boolean
  }

  export type PosPasskeyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "credentialId" | "publicKey" | "counter" | "transports" | "personKey" | "personName" | "deviceLabel" | "createdAt" | "createdBy" | "lastUsedAt" | "revokedAt" | "revokedBy", ExtArgs["result"]["posPasskey"]>

  export type $PosPasskeyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PosPasskey"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      credentialId: string
      publicKey: Uint8Array
      counter: number
      transports: string[]
      personKey: string
      personName: string
      deviceLabel: string | null
      createdAt: Date
      createdBy: string | null
      lastUsedAt: Date | null
      revokedAt: Date | null
      revokedBy: string | null
    }, ExtArgs["result"]["posPasskey"]>
    composites: {}
  }

  type PosPasskeyGetPayload<S extends boolean | null | undefined | PosPasskeyDefaultArgs> = $Result.GetResult<Prisma.$PosPasskeyPayload, S>

  type PosPasskeyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PosPasskeyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PosPasskeyCountAggregateInputType | true
    }

  export interface PosPasskeyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PosPasskey'], meta: { name: 'PosPasskey' } }
    /**
     * Find zero or one PosPasskey that matches the filter.
     * @param {PosPasskeyFindUniqueArgs} args - Arguments to find a PosPasskey
     * @example
     * // Get one PosPasskey
     * const posPasskey = await prisma.posPasskey.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PosPasskeyFindUniqueArgs>(args: SelectSubset<T, PosPasskeyFindUniqueArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PosPasskey that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PosPasskeyFindUniqueOrThrowArgs} args - Arguments to find a PosPasskey
     * @example
     * // Get one PosPasskey
     * const posPasskey = await prisma.posPasskey.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PosPasskeyFindUniqueOrThrowArgs>(args: SelectSubset<T, PosPasskeyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosPasskey that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyFindFirstArgs} args - Arguments to find a PosPasskey
     * @example
     * // Get one PosPasskey
     * const posPasskey = await prisma.posPasskey.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PosPasskeyFindFirstArgs>(args?: SelectSubset<T, PosPasskeyFindFirstArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosPasskey that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyFindFirstOrThrowArgs} args - Arguments to find a PosPasskey
     * @example
     * // Get one PosPasskey
     * const posPasskey = await prisma.posPasskey.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PosPasskeyFindFirstOrThrowArgs>(args?: SelectSubset<T, PosPasskeyFindFirstOrThrowArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PosPasskeys that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PosPasskeys
     * const posPasskeys = await prisma.posPasskey.findMany()
     * 
     * // Get first 10 PosPasskeys
     * const posPasskeys = await prisma.posPasskey.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const posPasskeyWithIdOnly = await prisma.posPasskey.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PosPasskeyFindManyArgs>(args?: SelectSubset<T, PosPasskeyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PosPasskey.
     * @param {PosPasskeyCreateArgs} args - Arguments to create a PosPasskey.
     * @example
     * // Create one PosPasskey
     * const PosPasskey = await prisma.posPasskey.create({
     *   data: {
     *     // ... data to create a PosPasskey
     *   }
     * })
     * 
     */
    create<T extends PosPasskeyCreateArgs>(args: SelectSubset<T, PosPasskeyCreateArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PosPasskeys.
     * @param {PosPasskeyCreateManyArgs} args - Arguments to create many PosPasskeys.
     * @example
     * // Create many PosPasskeys
     * const posPasskey = await prisma.posPasskey.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PosPasskeyCreateManyArgs>(args?: SelectSubset<T, PosPasskeyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PosPasskeys and returns the data saved in the database.
     * @param {PosPasskeyCreateManyAndReturnArgs} args - Arguments to create many PosPasskeys.
     * @example
     * // Create many PosPasskeys
     * const posPasskey = await prisma.posPasskey.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PosPasskeys and only return the `id`
     * const posPasskeyWithIdOnly = await prisma.posPasskey.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PosPasskeyCreateManyAndReturnArgs>(args?: SelectSubset<T, PosPasskeyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PosPasskey.
     * @param {PosPasskeyDeleteArgs} args - Arguments to delete one PosPasskey.
     * @example
     * // Delete one PosPasskey
     * const PosPasskey = await prisma.posPasskey.delete({
     *   where: {
     *     // ... filter to delete one PosPasskey
     *   }
     * })
     * 
     */
    delete<T extends PosPasskeyDeleteArgs>(args: SelectSubset<T, PosPasskeyDeleteArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PosPasskey.
     * @param {PosPasskeyUpdateArgs} args - Arguments to update one PosPasskey.
     * @example
     * // Update one PosPasskey
     * const posPasskey = await prisma.posPasskey.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PosPasskeyUpdateArgs>(args: SelectSubset<T, PosPasskeyUpdateArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PosPasskeys.
     * @param {PosPasskeyDeleteManyArgs} args - Arguments to filter PosPasskeys to delete.
     * @example
     * // Delete a few PosPasskeys
     * const { count } = await prisma.posPasskey.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PosPasskeyDeleteManyArgs>(args?: SelectSubset<T, PosPasskeyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosPasskeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PosPasskeys
     * const posPasskey = await prisma.posPasskey.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PosPasskeyUpdateManyArgs>(args: SelectSubset<T, PosPasskeyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosPasskeys and returns the data updated in the database.
     * @param {PosPasskeyUpdateManyAndReturnArgs} args - Arguments to update many PosPasskeys.
     * @example
     * // Update many PosPasskeys
     * const posPasskey = await prisma.posPasskey.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PosPasskeys and only return the `id`
     * const posPasskeyWithIdOnly = await prisma.posPasskey.updateManyAndReturn({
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
    updateManyAndReturn<T extends PosPasskeyUpdateManyAndReturnArgs>(args: SelectSubset<T, PosPasskeyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PosPasskey.
     * @param {PosPasskeyUpsertArgs} args - Arguments to update or create a PosPasskey.
     * @example
     * // Update or create a PosPasskey
     * const posPasskey = await prisma.posPasskey.upsert({
     *   create: {
     *     // ... data to create a PosPasskey
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PosPasskey we want to update
     *   }
     * })
     */
    upsert<T extends PosPasskeyUpsertArgs>(args: SelectSubset<T, PosPasskeyUpsertArgs<ExtArgs>>): Prisma__PosPasskeyClient<$Result.GetResult<Prisma.$PosPasskeyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PosPasskeys.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyCountArgs} args - Arguments to filter PosPasskeys to count.
     * @example
     * // Count the number of PosPasskeys
     * const count = await prisma.posPasskey.count({
     *   where: {
     *     // ... the filter for the PosPasskeys we want to count
     *   }
     * })
    **/
    count<T extends PosPasskeyCountArgs>(
      args?: Subset<T, PosPasskeyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PosPasskeyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PosPasskey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PosPasskeyAggregateArgs>(args: Subset<T, PosPasskeyAggregateArgs>): Prisma.PrismaPromise<GetPosPasskeyAggregateType<T>>

    /**
     * Group by PosPasskey.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyGroupByArgs} args - Group by arguments.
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
      T extends PosPasskeyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PosPasskeyGroupByArgs['orderBy'] }
        : { orderBy?: PosPasskeyGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PosPasskeyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPosPasskeyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PosPasskey model
   */
  readonly fields: PosPasskeyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PosPasskey.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PosPasskeyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the PosPasskey model
   */
  interface PosPasskeyFieldRefs {
    readonly id: FieldRef<"PosPasskey", 'String'>
    readonly credentialId: FieldRef<"PosPasskey", 'String'>
    readonly publicKey: FieldRef<"PosPasskey", 'Bytes'>
    readonly counter: FieldRef<"PosPasskey", 'Int'>
    readonly transports: FieldRef<"PosPasskey", 'String[]'>
    readonly personKey: FieldRef<"PosPasskey", 'String'>
    readonly personName: FieldRef<"PosPasskey", 'String'>
    readonly deviceLabel: FieldRef<"PosPasskey", 'String'>
    readonly createdAt: FieldRef<"PosPasskey", 'DateTime'>
    readonly createdBy: FieldRef<"PosPasskey", 'String'>
    readonly lastUsedAt: FieldRef<"PosPasskey", 'DateTime'>
    readonly revokedAt: FieldRef<"PosPasskey", 'DateTime'>
    readonly revokedBy: FieldRef<"PosPasskey", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PosPasskey findUnique
   */
  export type PosPasskeyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskey to fetch.
     */
    where: PosPasskeyWhereUniqueInput
  }

  /**
   * PosPasskey findUniqueOrThrow
   */
  export type PosPasskeyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskey to fetch.
     */
    where: PosPasskeyWhereUniqueInput
  }

  /**
   * PosPasskey findFirst
   */
  export type PosPasskeyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskey to fetch.
     */
    where?: PosPasskeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeys to fetch.
     */
    orderBy?: PosPasskeyOrderByWithRelationInput | PosPasskeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosPasskeys.
     */
    cursor?: PosPasskeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosPasskeys.
     */
    distinct?: PosPasskeyScalarFieldEnum | PosPasskeyScalarFieldEnum[]
  }

  /**
   * PosPasskey findFirstOrThrow
   */
  export type PosPasskeyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskey to fetch.
     */
    where?: PosPasskeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeys to fetch.
     */
    orderBy?: PosPasskeyOrderByWithRelationInput | PosPasskeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosPasskeys.
     */
    cursor?: PosPasskeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeys.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosPasskeys.
     */
    distinct?: PosPasskeyScalarFieldEnum | PosPasskeyScalarFieldEnum[]
  }

  /**
   * PosPasskey findMany
   */
  export type PosPasskeyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeys to fetch.
     */
    where?: PosPasskeyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeys to fetch.
     */
    orderBy?: PosPasskeyOrderByWithRelationInput | PosPasskeyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PosPasskeys.
     */
    cursor?: PosPasskeyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeys from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeys.
     */
    skip?: number
    distinct?: PosPasskeyScalarFieldEnum | PosPasskeyScalarFieldEnum[]
  }

  /**
   * PosPasskey create
   */
  export type PosPasskeyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * The data needed to create a PosPasskey.
     */
    data: XOR<PosPasskeyCreateInput, PosPasskeyUncheckedCreateInput>
  }

  /**
   * PosPasskey createMany
   */
  export type PosPasskeyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PosPasskeys.
     */
    data: PosPasskeyCreateManyInput | PosPasskeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosPasskey createManyAndReturn
   */
  export type PosPasskeyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * The data used to create many PosPasskeys.
     */
    data: PosPasskeyCreateManyInput | PosPasskeyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosPasskey update
   */
  export type PosPasskeyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * The data needed to update a PosPasskey.
     */
    data: XOR<PosPasskeyUpdateInput, PosPasskeyUncheckedUpdateInput>
    /**
     * Choose, which PosPasskey to update.
     */
    where: PosPasskeyWhereUniqueInput
  }

  /**
   * PosPasskey updateMany
   */
  export type PosPasskeyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PosPasskeys.
     */
    data: XOR<PosPasskeyUpdateManyMutationInput, PosPasskeyUncheckedUpdateManyInput>
    /**
     * Filter which PosPasskeys to update
     */
    where?: PosPasskeyWhereInput
    /**
     * Limit how many PosPasskeys to update.
     */
    limit?: number
  }

  /**
   * PosPasskey updateManyAndReturn
   */
  export type PosPasskeyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * The data used to update PosPasskeys.
     */
    data: XOR<PosPasskeyUpdateManyMutationInput, PosPasskeyUncheckedUpdateManyInput>
    /**
     * Filter which PosPasskeys to update
     */
    where?: PosPasskeyWhereInput
    /**
     * Limit how many PosPasskeys to update.
     */
    limit?: number
  }

  /**
   * PosPasskey upsert
   */
  export type PosPasskeyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * The filter to search for the PosPasskey to update in case it exists.
     */
    where: PosPasskeyWhereUniqueInput
    /**
     * In case the PosPasskey found by the `where` argument doesn't exist, create a new PosPasskey with this data.
     */
    create: XOR<PosPasskeyCreateInput, PosPasskeyUncheckedCreateInput>
    /**
     * In case the PosPasskey was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PosPasskeyUpdateInput, PosPasskeyUncheckedUpdateInput>
  }

  /**
   * PosPasskey delete
   */
  export type PosPasskeyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
    /**
     * Filter which PosPasskey to delete.
     */
    where: PosPasskeyWhereUniqueInput
  }

  /**
   * PosPasskey deleteMany
   */
  export type PosPasskeyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosPasskeys to delete
     */
    where?: PosPasskeyWhereInput
    /**
     * Limit how many PosPasskeys to delete.
     */
    limit?: number
  }

  /**
   * PosPasskey without action
   */
  export type PosPasskeyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskey
     */
    select?: PosPasskeySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskey
     */
    omit?: PosPasskeyOmit<ExtArgs> | null
  }


  /**
   * Model PosPasskeyInvite
   */

  export type AggregatePosPasskeyInvite = {
    _count: PosPasskeyInviteCountAggregateOutputType | null
    _min: PosPasskeyInviteMinAggregateOutputType | null
    _max: PosPasskeyInviteMaxAggregateOutputType | null
  }

  export type PosPasskeyInviteMinAggregateOutputType = {
    id: string | null
    tokenHash: string | null
    personKey: string | null
    personName: string | null
    createdBy: string | null
    createdAt: Date | null
    expiresAt: Date | null
    challenge: string | null
    usedAt: Date | null
  }

  export type PosPasskeyInviteMaxAggregateOutputType = {
    id: string | null
    tokenHash: string | null
    personKey: string | null
    personName: string | null
    createdBy: string | null
    createdAt: Date | null
    expiresAt: Date | null
    challenge: string | null
    usedAt: Date | null
  }

  export type PosPasskeyInviteCountAggregateOutputType = {
    id: number
    tokenHash: number
    personKey: number
    personName: number
    createdBy: number
    createdAt: number
    expiresAt: number
    challenge: number
    usedAt: number
    _all: number
  }


  export type PosPasskeyInviteMinAggregateInputType = {
    id?: true
    tokenHash?: true
    personKey?: true
    personName?: true
    createdBy?: true
    createdAt?: true
    expiresAt?: true
    challenge?: true
    usedAt?: true
  }

  export type PosPasskeyInviteMaxAggregateInputType = {
    id?: true
    tokenHash?: true
    personKey?: true
    personName?: true
    createdBy?: true
    createdAt?: true
    expiresAt?: true
    challenge?: true
    usedAt?: true
  }

  export type PosPasskeyInviteCountAggregateInputType = {
    id?: true
    tokenHash?: true
    personKey?: true
    personName?: true
    createdBy?: true
    createdAt?: true
    expiresAt?: true
    challenge?: true
    usedAt?: true
    _all?: true
  }

  export type PosPasskeyInviteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosPasskeyInvite to aggregate.
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeyInvites to fetch.
     */
    orderBy?: PosPasskeyInviteOrderByWithRelationInput | PosPasskeyInviteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PosPasskeyInviteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeyInvites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeyInvites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PosPasskeyInvites
    **/
    _count?: true | PosPasskeyInviteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PosPasskeyInviteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PosPasskeyInviteMaxAggregateInputType
  }

  export type GetPosPasskeyInviteAggregateType<T extends PosPasskeyInviteAggregateArgs> = {
        [P in keyof T & keyof AggregatePosPasskeyInvite]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePosPasskeyInvite[P]>
      : GetScalarType<T[P], AggregatePosPasskeyInvite[P]>
  }




  export type PosPasskeyInviteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PosPasskeyInviteWhereInput
    orderBy?: PosPasskeyInviteOrderByWithAggregationInput | PosPasskeyInviteOrderByWithAggregationInput[]
    by: PosPasskeyInviteScalarFieldEnum[] | PosPasskeyInviteScalarFieldEnum
    having?: PosPasskeyInviteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PosPasskeyInviteCountAggregateInputType | true
    _min?: PosPasskeyInviteMinAggregateInputType
    _max?: PosPasskeyInviteMaxAggregateInputType
  }

  export type PosPasskeyInviteGroupByOutputType = {
    id: string
    tokenHash: string
    personKey: string
    personName: string
    createdBy: string | null
    createdAt: Date
    expiresAt: Date
    challenge: string | null
    usedAt: Date | null
    _count: PosPasskeyInviteCountAggregateOutputType | null
    _min: PosPasskeyInviteMinAggregateOutputType | null
    _max: PosPasskeyInviteMaxAggregateOutputType | null
  }

  type GetPosPasskeyInviteGroupByPayload<T extends PosPasskeyInviteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PosPasskeyInviteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PosPasskeyInviteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PosPasskeyInviteGroupByOutputType[P]>
            : GetScalarType<T[P], PosPasskeyInviteGroupByOutputType[P]>
        }
      >
    >


  export type PosPasskeyInviteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenHash?: boolean
    personKey?: boolean
    personName?: boolean
    createdBy?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    challenge?: boolean
    usedAt?: boolean
  }, ExtArgs["result"]["posPasskeyInvite"]>

  export type PosPasskeyInviteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenHash?: boolean
    personKey?: boolean
    personName?: boolean
    createdBy?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    challenge?: boolean
    usedAt?: boolean
  }, ExtArgs["result"]["posPasskeyInvite"]>

  export type PosPasskeyInviteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tokenHash?: boolean
    personKey?: boolean
    personName?: boolean
    createdBy?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    challenge?: boolean
    usedAt?: boolean
  }, ExtArgs["result"]["posPasskeyInvite"]>

  export type PosPasskeyInviteSelectScalar = {
    id?: boolean
    tokenHash?: boolean
    personKey?: boolean
    personName?: boolean
    createdBy?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    challenge?: boolean
    usedAt?: boolean
  }

  export type PosPasskeyInviteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tokenHash" | "personKey" | "personName" | "createdBy" | "createdAt" | "expiresAt" | "challenge" | "usedAt", ExtArgs["result"]["posPasskeyInvite"]>

  export type $PosPasskeyInvitePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PosPasskeyInvite"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tokenHash: string
      personKey: string
      personName: string
      createdBy: string | null
      createdAt: Date
      expiresAt: Date
      challenge: string | null
      usedAt: Date | null
    }, ExtArgs["result"]["posPasskeyInvite"]>
    composites: {}
  }

  type PosPasskeyInviteGetPayload<S extends boolean | null | undefined | PosPasskeyInviteDefaultArgs> = $Result.GetResult<Prisma.$PosPasskeyInvitePayload, S>

  type PosPasskeyInviteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PosPasskeyInviteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PosPasskeyInviteCountAggregateInputType | true
    }

  export interface PosPasskeyInviteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PosPasskeyInvite'], meta: { name: 'PosPasskeyInvite' } }
    /**
     * Find zero or one PosPasskeyInvite that matches the filter.
     * @param {PosPasskeyInviteFindUniqueArgs} args - Arguments to find a PosPasskeyInvite
     * @example
     * // Get one PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PosPasskeyInviteFindUniqueArgs>(args: SelectSubset<T, PosPasskeyInviteFindUniqueArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PosPasskeyInvite that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PosPasskeyInviteFindUniqueOrThrowArgs} args - Arguments to find a PosPasskeyInvite
     * @example
     * // Get one PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PosPasskeyInviteFindUniqueOrThrowArgs>(args: SelectSubset<T, PosPasskeyInviteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosPasskeyInvite that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteFindFirstArgs} args - Arguments to find a PosPasskeyInvite
     * @example
     * // Get one PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PosPasskeyInviteFindFirstArgs>(args?: SelectSubset<T, PosPasskeyInviteFindFirstArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PosPasskeyInvite that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteFindFirstOrThrowArgs} args - Arguments to find a PosPasskeyInvite
     * @example
     * // Get one PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PosPasskeyInviteFindFirstOrThrowArgs>(args?: SelectSubset<T, PosPasskeyInviteFindFirstOrThrowArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PosPasskeyInvites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PosPasskeyInvites
     * const posPasskeyInvites = await prisma.posPasskeyInvite.findMany()
     * 
     * // Get first 10 PosPasskeyInvites
     * const posPasskeyInvites = await prisma.posPasskeyInvite.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const posPasskeyInviteWithIdOnly = await prisma.posPasskeyInvite.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PosPasskeyInviteFindManyArgs>(args?: SelectSubset<T, PosPasskeyInviteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PosPasskeyInvite.
     * @param {PosPasskeyInviteCreateArgs} args - Arguments to create a PosPasskeyInvite.
     * @example
     * // Create one PosPasskeyInvite
     * const PosPasskeyInvite = await prisma.posPasskeyInvite.create({
     *   data: {
     *     // ... data to create a PosPasskeyInvite
     *   }
     * })
     * 
     */
    create<T extends PosPasskeyInviteCreateArgs>(args: SelectSubset<T, PosPasskeyInviteCreateArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PosPasskeyInvites.
     * @param {PosPasskeyInviteCreateManyArgs} args - Arguments to create many PosPasskeyInvites.
     * @example
     * // Create many PosPasskeyInvites
     * const posPasskeyInvite = await prisma.posPasskeyInvite.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PosPasskeyInviteCreateManyArgs>(args?: SelectSubset<T, PosPasskeyInviteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PosPasskeyInvites and returns the data saved in the database.
     * @param {PosPasskeyInviteCreateManyAndReturnArgs} args - Arguments to create many PosPasskeyInvites.
     * @example
     * // Create many PosPasskeyInvites
     * const posPasskeyInvite = await prisma.posPasskeyInvite.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PosPasskeyInvites and only return the `id`
     * const posPasskeyInviteWithIdOnly = await prisma.posPasskeyInvite.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PosPasskeyInviteCreateManyAndReturnArgs>(args?: SelectSubset<T, PosPasskeyInviteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PosPasskeyInvite.
     * @param {PosPasskeyInviteDeleteArgs} args - Arguments to delete one PosPasskeyInvite.
     * @example
     * // Delete one PosPasskeyInvite
     * const PosPasskeyInvite = await prisma.posPasskeyInvite.delete({
     *   where: {
     *     // ... filter to delete one PosPasskeyInvite
     *   }
     * })
     * 
     */
    delete<T extends PosPasskeyInviteDeleteArgs>(args: SelectSubset<T, PosPasskeyInviteDeleteArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PosPasskeyInvite.
     * @param {PosPasskeyInviteUpdateArgs} args - Arguments to update one PosPasskeyInvite.
     * @example
     * // Update one PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PosPasskeyInviteUpdateArgs>(args: SelectSubset<T, PosPasskeyInviteUpdateArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PosPasskeyInvites.
     * @param {PosPasskeyInviteDeleteManyArgs} args - Arguments to filter PosPasskeyInvites to delete.
     * @example
     * // Delete a few PosPasskeyInvites
     * const { count } = await prisma.posPasskeyInvite.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PosPasskeyInviteDeleteManyArgs>(args?: SelectSubset<T, PosPasskeyInviteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosPasskeyInvites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PosPasskeyInvites
     * const posPasskeyInvite = await prisma.posPasskeyInvite.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PosPasskeyInviteUpdateManyArgs>(args: SelectSubset<T, PosPasskeyInviteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PosPasskeyInvites and returns the data updated in the database.
     * @param {PosPasskeyInviteUpdateManyAndReturnArgs} args - Arguments to update many PosPasskeyInvites.
     * @example
     * // Update many PosPasskeyInvites
     * const posPasskeyInvite = await prisma.posPasskeyInvite.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PosPasskeyInvites and only return the `id`
     * const posPasskeyInviteWithIdOnly = await prisma.posPasskeyInvite.updateManyAndReturn({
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
    updateManyAndReturn<T extends PosPasskeyInviteUpdateManyAndReturnArgs>(args: SelectSubset<T, PosPasskeyInviteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PosPasskeyInvite.
     * @param {PosPasskeyInviteUpsertArgs} args - Arguments to update or create a PosPasskeyInvite.
     * @example
     * // Update or create a PosPasskeyInvite
     * const posPasskeyInvite = await prisma.posPasskeyInvite.upsert({
     *   create: {
     *     // ... data to create a PosPasskeyInvite
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PosPasskeyInvite we want to update
     *   }
     * })
     */
    upsert<T extends PosPasskeyInviteUpsertArgs>(args: SelectSubset<T, PosPasskeyInviteUpsertArgs<ExtArgs>>): Prisma__PosPasskeyInviteClient<$Result.GetResult<Prisma.$PosPasskeyInvitePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PosPasskeyInvites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteCountArgs} args - Arguments to filter PosPasskeyInvites to count.
     * @example
     * // Count the number of PosPasskeyInvites
     * const count = await prisma.posPasskeyInvite.count({
     *   where: {
     *     // ... the filter for the PosPasskeyInvites we want to count
     *   }
     * })
    **/
    count<T extends PosPasskeyInviteCountArgs>(
      args?: Subset<T, PosPasskeyInviteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PosPasskeyInviteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PosPasskeyInvite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PosPasskeyInviteAggregateArgs>(args: Subset<T, PosPasskeyInviteAggregateArgs>): Prisma.PrismaPromise<GetPosPasskeyInviteAggregateType<T>>

    /**
     * Group by PosPasskeyInvite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosPasskeyInviteGroupByArgs} args - Group by arguments.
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
      T extends PosPasskeyInviteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PosPasskeyInviteGroupByArgs['orderBy'] }
        : { orderBy?: PosPasskeyInviteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PosPasskeyInviteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPosPasskeyInviteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PosPasskeyInvite model
   */
  readonly fields: PosPasskeyInviteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PosPasskeyInvite.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PosPasskeyInviteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the PosPasskeyInvite model
   */
  interface PosPasskeyInviteFieldRefs {
    readonly id: FieldRef<"PosPasskeyInvite", 'String'>
    readonly tokenHash: FieldRef<"PosPasskeyInvite", 'String'>
    readonly personKey: FieldRef<"PosPasskeyInvite", 'String'>
    readonly personName: FieldRef<"PosPasskeyInvite", 'String'>
    readonly createdBy: FieldRef<"PosPasskeyInvite", 'String'>
    readonly createdAt: FieldRef<"PosPasskeyInvite", 'DateTime'>
    readonly expiresAt: FieldRef<"PosPasskeyInvite", 'DateTime'>
    readonly challenge: FieldRef<"PosPasskeyInvite", 'String'>
    readonly usedAt: FieldRef<"PosPasskeyInvite", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PosPasskeyInvite findUnique
   */
  export type PosPasskeyInviteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeyInvite to fetch.
     */
    where: PosPasskeyInviteWhereUniqueInput
  }

  /**
   * PosPasskeyInvite findUniqueOrThrow
   */
  export type PosPasskeyInviteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeyInvite to fetch.
     */
    where: PosPasskeyInviteWhereUniqueInput
  }

  /**
   * PosPasskeyInvite findFirst
   */
  export type PosPasskeyInviteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeyInvite to fetch.
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeyInvites to fetch.
     */
    orderBy?: PosPasskeyInviteOrderByWithRelationInput | PosPasskeyInviteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosPasskeyInvites.
     */
    cursor?: PosPasskeyInviteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeyInvites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeyInvites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosPasskeyInvites.
     */
    distinct?: PosPasskeyInviteScalarFieldEnum | PosPasskeyInviteScalarFieldEnum[]
  }

  /**
   * PosPasskeyInvite findFirstOrThrow
   */
  export type PosPasskeyInviteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeyInvite to fetch.
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeyInvites to fetch.
     */
    orderBy?: PosPasskeyInviteOrderByWithRelationInput | PosPasskeyInviteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PosPasskeyInvites.
     */
    cursor?: PosPasskeyInviteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeyInvites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeyInvites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PosPasskeyInvites.
     */
    distinct?: PosPasskeyInviteScalarFieldEnum | PosPasskeyInviteScalarFieldEnum[]
  }

  /**
   * PosPasskeyInvite findMany
   */
  export type PosPasskeyInviteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter, which PosPasskeyInvites to fetch.
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PosPasskeyInvites to fetch.
     */
    orderBy?: PosPasskeyInviteOrderByWithRelationInput | PosPasskeyInviteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PosPasskeyInvites.
     */
    cursor?: PosPasskeyInviteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PosPasskeyInvites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PosPasskeyInvites.
     */
    skip?: number
    distinct?: PosPasskeyInviteScalarFieldEnum | PosPasskeyInviteScalarFieldEnum[]
  }

  /**
   * PosPasskeyInvite create
   */
  export type PosPasskeyInviteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * The data needed to create a PosPasskeyInvite.
     */
    data: XOR<PosPasskeyInviteCreateInput, PosPasskeyInviteUncheckedCreateInput>
  }

  /**
   * PosPasskeyInvite createMany
   */
  export type PosPasskeyInviteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PosPasskeyInvites.
     */
    data: PosPasskeyInviteCreateManyInput | PosPasskeyInviteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosPasskeyInvite createManyAndReturn
   */
  export type PosPasskeyInviteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * The data used to create many PosPasskeyInvites.
     */
    data: PosPasskeyInviteCreateManyInput | PosPasskeyInviteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PosPasskeyInvite update
   */
  export type PosPasskeyInviteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * The data needed to update a PosPasskeyInvite.
     */
    data: XOR<PosPasskeyInviteUpdateInput, PosPasskeyInviteUncheckedUpdateInput>
    /**
     * Choose, which PosPasskeyInvite to update.
     */
    where: PosPasskeyInviteWhereUniqueInput
  }

  /**
   * PosPasskeyInvite updateMany
   */
  export type PosPasskeyInviteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PosPasskeyInvites.
     */
    data: XOR<PosPasskeyInviteUpdateManyMutationInput, PosPasskeyInviteUncheckedUpdateManyInput>
    /**
     * Filter which PosPasskeyInvites to update
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * Limit how many PosPasskeyInvites to update.
     */
    limit?: number
  }

  /**
   * PosPasskeyInvite updateManyAndReturn
   */
  export type PosPasskeyInviteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * The data used to update PosPasskeyInvites.
     */
    data: XOR<PosPasskeyInviteUpdateManyMutationInput, PosPasskeyInviteUncheckedUpdateManyInput>
    /**
     * Filter which PosPasskeyInvites to update
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * Limit how many PosPasskeyInvites to update.
     */
    limit?: number
  }

  /**
   * PosPasskeyInvite upsert
   */
  export type PosPasskeyInviteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * The filter to search for the PosPasskeyInvite to update in case it exists.
     */
    where: PosPasskeyInviteWhereUniqueInput
    /**
     * In case the PosPasskeyInvite found by the `where` argument doesn't exist, create a new PosPasskeyInvite with this data.
     */
    create: XOR<PosPasskeyInviteCreateInput, PosPasskeyInviteUncheckedCreateInput>
    /**
     * In case the PosPasskeyInvite was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PosPasskeyInviteUpdateInput, PosPasskeyInviteUncheckedUpdateInput>
  }

  /**
   * PosPasskeyInvite delete
   */
  export type PosPasskeyInviteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
    /**
     * Filter which PosPasskeyInvite to delete.
     */
    where: PosPasskeyInviteWhereUniqueInput
  }

  /**
   * PosPasskeyInvite deleteMany
   */
  export type PosPasskeyInviteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PosPasskeyInvites to delete
     */
    where?: PosPasskeyInviteWhereInput
    /**
     * Limit how many PosPasskeyInvites to delete.
     */
    limit?: number
  }

  /**
   * PosPasskeyInvite without action
   */
  export type PosPasskeyInviteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PosPasskeyInvite
     */
    select?: PosPasskeyInviteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PosPasskeyInvite
     */
    omit?: PosPasskeyInviteOmit<ExtArgs> | null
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


  export const DropScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    startDate: 'startDate',
    endDate: 'endDate',
    isActive: 'isActive',
    password: 'password',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DropScalarFieldEnum = (typeof DropScalarFieldEnum)[keyof typeof DropScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    orderNumber: 'orderNumber',
    userId: 'userId',
    status: 'status',
    total: 'total',
    campaignDiscount: 'campaignDiscount',
    campaignName: 'campaignName',
    platformFeeAmount: 'platformFeeAmount',
    connectedAccountId: 'connectedAccountId',
    stripePaymentIntentId: 'stripePaymentIntentId',
    shippingFirstName: 'shippingFirstName',
    shippingLastName: 'shippingLastName',
    shippingEmail: 'shippingEmail',
    shippingPhone: 'shippingPhone',
    shippingAddress: 'shippingAddress',
    shippingCity: 'shippingCity',
    shippingState: 'shippingState',
    shippingZipCode: 'shippingZipCode',
    shippingCountry: 'shippingCountry',
    deliveryMethod: 'deliveryMethod',
    pickupLocationId: 'pickupLocationId',
    pickupLocationName: 'pickupLocationName',
    shippingApartment: 'shippingApartment',
    channel: 'channel',
    paymentMethod: 'paymentMethod',
    stripeTransferId: 'stripeTransferId',
    refundedAt: 'refundedAt',
    stripeRefundId: 'stripeRefundId',
    stripeCheckoutSessionId: 'stripeCheckoutSessionId',
    posSoldBy: 'posSoldBy',
    posReaderId: 'posReaderId',
    posReaderPaymentIntentId: 'posReaderPaymentIntentId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    archivedAt: 'archivedAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const OrderItemScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    productId: 'productId',
    variantId: 'variantId',
    sku: 'sku',
    quantity: 'quantity',
    price: 'price'
  };

  export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    price: 'price',
    images: 'images',
    slug: 'slug',
    category: 'category',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    inStock: 'inStock',
    isActive: 'isActive',
    dropId: 'dropId'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const ProductVariantScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    size: 'size',
    color: 'color',
    sku: 'sku',
    stock: 'stock'
  };

  export type ProductVariantScalarFieldEnum = (typeof ProductVariantScalarFieldEnum)[keyof typeof ProductVariantScalarFieldEnum]


  export const StockHoldScalarFieldEnum: {
    id: 'id',
    variantId: 'variantId',
    quantity: 'quantity',
    orderId: 'orderId',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type StockHoldScalarFieldEnum = (typeof StockHoldScalarFieldEnum)[keyof typeof StockHoldScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    phoneNumber: 'phoneNumber',
    instagramHandle: 'instagramHandle',
    firebaseUid: 'firebaseUid',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const WebhookLogScalarFieldEnum: {
    id: 'id',
    paymentIntentId: 'paymentIntentId',
    eventType: 'eventType',
    processedAt: 'processedAt',
    orderId: 'orderId'
  };

  export type WebhookLogScalarFieldEnum = (typeof WebhookLogScalarFieldEnum)[keyof typeof WebhookLogScalarFieldEnum]


  export const ProductArchiveScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    scope: 'scope',
    snapshot: 'snapshot',
    archivedAt: 'archivedAt',
    archivedBy: 'archivedBy',
    restoredAt: 'restoredAt',
    restoredBy: 'restoredBy'
  };

  export type ProductArchiveScalarFieldEnum = (typeof ProductArchiveScalarFieldEnum)[keyof typeof ProductArchiveScalarFieldEnum]


  export const PosLoginGuardScalarFieldEnum: {
    key: 'key',
    failures: 'failures',
    windowStart: 'windowStart',
    lockedUntil: 'lockedUntil'
  };

  export type PosLoginGuardScalarFieldEnum = (typeof PosLoginGuardScalarFieldEnum)[keyof typeof PosLoginGuardScalarFieldEnum]


  export const PosPasskeyScalarFieldEnum: {
    id: 'id',
    credentialId: 'credentialId',
    publicKey: 'publicKey',
    counter: 'counter',
    transports: 'transports',
    personKey: 'personKey',
    personName: 'personName',
    deviceLabel: 'deviceLabel',
    createdAt: 'createdAt',
    createdBy: 'createdBy',
    lastUsedAt: 'lastUsedAt',
    revokedAt: 'revokedAt',
    revokedBy: 'revokedBy'
  };

  export type PosPasskeyScalarFieldEnum = (typeof PosPasskeyScalarFieldEnum)[keyof typeof PosPasskeyScalarFieldEnum]


  export const PosPasskeyInviteScalarFieldEnum: {
    id: 'id',
    tokenHash: 'tokenHash',
    personKey: 'personKey',
    personName: 'personName',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    expiresAt: 'expiresAt',
    challenge: 'challenge',
    usedAt: 'usedAt'
  };

  export type PosPasskeyInviteScalarFieldEnum = (typeof PosPasskeyInviteScalarFieldEnum)[keyof typeof PosPasskeyInviteScalarFieldEnum]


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
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'OrderStatus'
   */
  export type EnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus'>
    


  /**
   * Reference to a field of type 'OrderStatus[]'
   */
  export type ListEnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Bytes'
   */
  export type BytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes'>
    


  /**
   * Reference to a field of type 'Bytes[]'
   */
  export type ListBytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes[]'>
    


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


  export type DropWhereInput = {
    AND?: DropWhereInput | DropWhereInput[]
    OR?: DropWhereInput[]
    NOT?: DropWhereInput | DropWhereInput[]
    id?: StringFilter<"Drop"> | string
    name?: StringFilter<"Drop"> | string
    description?: StringNullableFilter<"Drop"> | string | null
    startDate?: DateTimeFilter<"Drop"> | Date | string
    endDate?: DateTimeNullableFilter<"Drop"> | Date | string | null
    isActive?: BoolFilter<"Drop"> | boolean
    password?: StringNullableFilter<"Drop"> | string | null
    createdAt?: DateTimeFilter<"Drop"> | Date | string
    updatedAt?: DateTimeFilter<"Drop"> | Date | string
    Product?: ProductListRelationFilter
  }

  export type DropOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Product?: ProductOrderByRelationAggregateInput
  }

  export type DropWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DropWhereInput | DropWhereInput[]
    OR?: DropWhereInput[]
    NOT?: DropWhereInput | DropWhereInput[]
    name?: StringFilter<"Drop"> | string
    description?: StringNullableFilter<"Drop"> | string | null
    startDate?: DateTimeFilter<"Drop"> | Date | string
    endDate?: DateTimeNullableFilter<"Drop"> | Date | string | null
    isActive?: BoolFilter<"Drop"> | boolean
    password?: StringNullableFilter<"Drop"> | string | null
    createdAt?: DateTimeFilter<"Drop"> | Date | string
    updatedAt?: DateTimeFilter<"Drop"> | Date | string
    Product?: ProductListRelationFilter
  }, "id">

  export type DropOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    startDate?: SortOrder
    endDate?: SortOrderInput | SortOrder
    isActive?: SortOrder
    password?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DropCountOrderByAggregateInput
    _max?: DropMaxOrderByAggregateInput
    _min?: DropMinOrderByAggregateInput
  }

  export type DropScalarWhereWithAggregatesInput = {
    AND?: DropScalarWhereWithAggregatesInput | DropScalarWhereWithAggregatesInput[]
    OR?: DropScalarWhereWithAggregatesInput[]
    NOT?: DropScalarWhereWithAggregatesInput | DropScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Drop"> | string
    name?: StringWithAggregatesFilter<"Drop"> | string
    description?: StringNullableWithAggregatesFilter<"Drop"> | string | null
    startDate?: DateTimeWithAggregatesFilter<"Drop"> | Date | string
    endDate?: DateTimeNullableWithAggregatesFilter<"Drop"> | Date | string | null
    isActive?: BoolWithAggregatesFilter<"Drop"> | boolean
    password?: StringNullableWithAggregatesFilter<"Drop"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Drop"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Drop"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: StringFilter<"Order"> | string
    orderNumber?: StringFilter<"Order"> | string
    userId?: StringFilter<"Order"> | string
    status?: EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus
    total?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    campaignDiscount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    campaignName?: StringNullableFilter<"Order"> | string | null
    platformFeeAmount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: StringNullableFilter<"Order"> | string | null
    stripePaymentIntentId?: StringNullableFilter<"Order"> | string | null
    shippingFirstName?: StringNullableFilter<"Order"> | string | null
    shippingLastName?: StringNullableFilter<"Order"> | string | null
    shippingEmail?: StringNullableFilter<"Order"> | string | null
    shippingPhone?: StringNullableFilter<"Order"> | string | null
    shippingAddress?: StringNullableFilter<"Order"> | string | null
    shippingCity?: StringNullableFilter<"Order"> | string | null
    shippingState?: StringNullableFilter<"Order"> | string | null
    shippingZipCode?: StringNullableFilter<"Order"> | string | null
    shippingCountry?: StringNullableFilter<"Order"> | string | null
    deliveryMethod?: StringNullableFilter<"Order"> | string | null
    pickupLocationId?: StringNullableFilter<"Order"> | string | null
    pickupLocationName?: StringNullableFilter<"Order"> | string | null
    shippingApartment?: StringNullableFilter<"Order"> | string | null
    channel?: StringFilter<"Order"> | string
    paymentMethod?: StringNullableFilter<"Order"> | string | null
    stripeTransferId?: StringNullableFilter<"Order"> | string | null
    refundedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    stripeRefundId?: StringNullableFilter<"Order"> | string | null
    stripeCheckoutSessionId?: StringNullableFilter<"Order"> | string | null
    posSoldBy?: StringNullableFilter<"Order"> | string | null
    posReaderId?: StringNullableFilter<"Order"> | string | null
    posReaderPaymentIntentId?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    archivedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    User?: XOR<UserScalarRelationFilter, UserWhereInput>
    OrderItem?: OrderItemListRelationFilter
    WebhookLog?: WebhookLogListRelationFilter
    StockHold?: StockHoldListRelationFilter
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    userId?: SortOrder
    status?: SortOrder
    total?: SortOrder
    campaignDiscount?: SortOrderInput | SortOrder
    campaignName?: SortOrderInput | SortOrder
    platformFeeAmount?: SortOrderInput | SortOrder
    connectedAccountId?: SortOrderInput | SortOrder
    stripePaymentIntentId?: SortOrderInput | SortOrder
    shippingFirstName?: SortOrderInput | SortOrder
    shippingLastName?: SortOrderInput | SortOrder
    shippingEmail?: SortOrderInput | SortOrder
    shippingPhone?: SortOrderInput | SortOrder
    shippingAddress?: SortOrderInput | SortOrder
    shippingCity?: SortOrderInput | SortOrder
    shippingState?: SortOrderInput | SortOrder
    shippingZipCode?: SortOrderInput | SortOrder
    shippingCountry?: SortOrderInput | SortOrder
    deliveryMethod?: SortOrderInput | SortOrder
    pickupLocationId?: SortOrderInput | SortOrder
    pickupLocationName?: SortOrderInput | SortOrder
    shippingApartment?: SortOrderInput | SortOrder
    channel?: SortOrder
    paymentMethod?: SortOrderInput | SortOrder
    stripeTransferId?: SortOrderInput | SortOrder
    refundedAt?: SortOrderInput | SortOrder
    stripeRefundId?: SortOrderInput | SortOrder
    stripeCheckoutSessionId?: SortOrderInput | SortOrder
    posSoldBy?: SortOrderInput | SortOrder
    posReaderId?: SortOrderInput | SortOrder
    posReaderPaymentIntentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrderInput | SortOrder
    User?: UserOrderByWithRelationInput
    OrderItem?: OrderItemOrderByRelationAggregateInput
    WebhookLog?: WebhookLogOrderByRelationAggregateInput
    StockHold?: StockHoldOrderByRelationAggregateInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    orderNumber?: string
    stripePaymentIntentId?: string
    stripeTransferId?: string
    stripeRefundId?: string
    stripeCheckoutSessionId?: string
    posReaderPaymentIntentId?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    userId?: StringFilter<"Order"> | string
    status?: EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus
    total?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    campaignDiscount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    campaignName?: StringNullableFilter<"Order"> | string | null
    platformFeeAmount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: StringNullableFilter<"Order"> | string | null
    shippingFirstName?: StringNullableFilter<"Order"> | string | null
    shippingLastName?: StringNullableFilter<"Order"> | string | null
    shippingEmail?: StringNullableFilter<"Order"> | string | null
    shippingPhone?: StringNullableFilter<"Order"> | string | null
    shippingAddress?: StringNullableFilter<"Order"> | string | null
    shippingCity?: StringNullableFilter<"Order"> | string | null
    shippingState?: StringNullableFilter<"Order"> | string | null
    shippingZipCode?: StringNullableFilter<"Order"> | string | null
    shippingCountry?: StringNullableFilter<"Order"> | string | null
    deliveryMethod?: StringNullableFilter<"Order"> | string | null
    pickupLocationId?: StringNullableFilter<"Order"> | string | null
    pickupLocationName?: StringNullableFilter<"Order"> | string | null
    shippingApartment?: StringNullableFilter<"Order"> | string | null
    channel?: StringFilter<"Order"> | string
    paymentMethod?: StringNullableFilter<"Order"> | string | null
    refundedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    posSoldBy?: StringNullableFilter<"Order"> | string | null
    posReaderId?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    archivedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    User?: XOR<UserScalarRelationFilter, UserWhereInput>
    OrderItem?: OrderItemListRelationFilter
    WebhookLog?: WebhookLogListRelationFilter
    StockHold?: StockHoldListRelationFilter
  }, "id" | "orderNumber" | "stripePaymentIntentId" | "stripeTransferId" | "stripeRefundId" | "stripeCheckoutSessionId" | "posReaderPaymentIntentId">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    userId?: SortOrder
    status?: SortOrder
    total?: SortOrder
    campaignDiscount?: SortOrderInput | SortOrder
    campaignName?: SortOrderInput | SortOrder
    platformFeeAmount?: SortOrderInput | SortOrder
    connectedAccountId?: SortOrderInput | SortOrder
    stripePaymentIntentId?: SortOrderInput | SortOrder
    shippingFirstName?: SortOrderInput | SortOrder
    shippingLastName?: SortOrderInput | SortOrder
    shippingEmail?: SortOrderInput | SortOrder
    shippingPhone?: SortOrderInput | SortOrder
    shippingAddress?: SortOrderInput | SortOrder
    shippingCity?: SortOrderInput | SortOrder
    shippingState?: SortOrderInput | SortOrder
    shippingZipCode?: SortOrderInput | SortOrder
    shippingCountry?: SortOrderInput | SortOrder
    deliveryMethod?: SortOrderInput | SortOrder
    pickupLocationId?: SortOrderInput | SortOrder
    pickupLocationName?: SortOrderInput | SortOrder
    shippingApartment?: SortOrderInput | SortOrder
    channel?: SortOrder
    paymentMethod?: SortOrderInput | SortOrder
    stripeTransferId?: SortOrderInput | SortOrder
    refundedAt?: SortOrderInput | SortOrder
    stripeRefundId?: SortOrderInput | SortOrder
    stripeCheckoutSessionId?: SortOrderInput | SortOrder
    posSoldBy?: SortOrderInput | SortOrder
    posReaderId?: SortOrderInput | SortOrder
    posReaderPaymentIntentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrderInput | SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Order"> | string
    orderNumber?: StringWithAggregatesFilter<"Order"> | string
    userId?: StringWithAggregatesFilter<"Order"> | string
    status?: EnumOrderStatusWithAggregatesFilter<"Order"> | $Enums.OrderStatus
    total?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    campaignDiscount?: DecimalNullableWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    campaignName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    platformFeeAmount?: DecimalNullableWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    stripePaymentIntentId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingFirstName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingLastName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingEmail?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingPhone?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingAddress?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingCity?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingState?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingZipCode?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingCountry?: StringNullableWithAggregatesFilter<"Order"> | string | null
    deliveryMethod?: StringNullableWithAggregatesFilter<"Order"> | string | null
    pickupLocationId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    pickupLocationName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    shippingApartment?: StringNullableWithAggregatesFilter<"Order"> | string | null
    channel?: StringWithAggregatesFilter<"Order"> | string
    paymentMethod?: StringNullableWithAggregatesFilter<"Order"> | string | null
    stripeTransferId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    refundedAt?: DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null
    stripeRefundId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    stripeCheckoutSessionId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    posSoldBy?: StringNullableWithAggregatesFilter<"Order"> | string | null
    posReaderId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    posReaderPaymentIntentId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    archivedAt?: DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null
  }

  export type OrderItemWhereInput = {
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    id?: StringFilter<"OrderItem"> | string
    orderId?: StringFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    sku?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    price?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    Order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    ProductVariant?: XOR<ProductVariantNullableScalarRelationFilter, ProductVariantWhereInput> | null
  }

  export type OrderItemOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    variantId?: SortOrderInput | SortOrder
    sku?: SortOrderInput | SortOrder
    quantity?: SortOrder
    price?: SortOrder
    Order?: OrderOrderByWithRelationInput
    Product?: ProductOrderByWithRelationInput
    ProductVariant?: ProductVariantOrderByWithRelationInput
  }

  export type OrderItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    orderId?: StringFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    sku?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    price?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
    Order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    ProductVariant?: XOR<ProductVariantNullableScalarRelationFilter, ProductVariantWhereInput> | null
  }, "id">

  export type OrderItemOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    variantId?: SortOrderInput | SortOrder
    sku?: SortOrderInput | SortOrder
    quantity?: SortOrder
    price?: SortOrder
    _count?: OrderItemCountOrderByAggregateInput
    _avg?: OrderItemAvgOrderByAggregateInput
    _max?: OrderItemMaxOrderByAggregateInput
    _min?: OrderItemMinOrderByAggregateInput
    _sum?: OrderItemSumOrderByAggregateInput
  }

  export type OrderItemScalarWhereWithAggregatesInput = {
    AND?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    OR?: OrderItemScalarWhereWithAggregatesInput[]
    NOT?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OrderItem"> | string
    orderId?: StringWithAggregatesFilter<"OrderItem"> | string
    productId?: StringWithAggregatesFilter<"OrderItem"> | string
    variantId?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    sku?: StringNullableWithAggregatesFilter<"OrderItem"> | string | null
    quantity?: IntWithAggregatesFilter<"OrderItem"> | number
    price?: DecimalWithAggregatesFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    price?: DecimalFilter<"Product"> | Decimal | DecimalJsLike | number | string
    images?: StringNullableListFilter<"Product">
    slug?: StringFilter<"Product"> | string
    category?: StringNullableFilter<"Product"> | string | null
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    inStock?: BoolFilter<"Product"> | boolean
    isActive?: BoolFilter<"Product"> | boolean
    dropId?: StringNullableFilter<"Product"> | string | null
    OrderItem?: OrderItemListRelationFilter
    Drop?: XOR<DropNullableScalarRelationFilter, DropWhereInput> | null
    ProductVariant?: ProductVariantListRelationFilter
    ProductArchive?: ProductArchiveListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    images?: SortOrder
    slug?: SortOrder
    category?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inStock?: SortOrder
    isActive?: SortOrder
    dropId?: SortOrderInput | SortOrder
    OrderItem?: OrderItemOrderByRelationAggregateInput
    Drop?: DropOrderByWithRelationInput
    ProductVariant?: ProductVariantOrderByRelationAggregateInput
    ProductArchive?: ProductArchiveOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    price?: DecimalFilter<"Product"> | Decimal | DecimalJsLike | number | string
    images?: StringNullableListFilter<"Product">
    category?: StringNullableFilter<"Product"> | string | null
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    inStock?: BoolFilter<"Product"> | boolean
    isActive?: BoolFilter<"Product"> | boolean
    dropId?: StringNullableFilter<"Product"> | string | null
    OrderItem?: OrderItemListRelationFilter
    Drop?: XOR<DropNullableScalarRelationFilter, DropWhereInput> | null
    ProductVariant?: ProductVariantListRelationFilter
    ProductArchive?: ProductArchiveListRelationFilter
  }, "id" | "slug">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrder
    images?: SortOrder
    slug?: SortOrder
    category?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inStock?: SortOrder
    isActive?: SortOrder
    dropId?: SortOrderInput | SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Product"> | string
    name?: StringWithAggregatesFilter<"Product"> | string
    description?: StringNullableWithAggregatesFilter<"Product"> | string | null
    price?: DecimalWithAggregatesFilter<"Product"> | Decimal | DecimalJsLike | number | string
    images?: StringNullableListFilter<"Product">
    slug?: StringWithAggregatesFilter<"Product"> | string
    category?: StringNullableWithAggregatesFilter<"Product"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    inStock?: BoolWithAggregatesFilter<"Product"> | boolean
    isActive?: BoolWithAggregatesFilter<"Product"> | boolean
    dropId?: StringNullableWithAggregatesFilter<"Product"> | string | null
  }

  export type ProductVariantWhereInput = {
    AND?: ProductVariantWhereInput | ProductVariantWhereInput[]
    OR?: ProductVariantWhereInput[]
    NOT?: ProductVariantWhereInput | ProductVariantWhereInput[]
    id?: StringFilter<"ProductVariant"> | string
    productId?: StringFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    color?: StringNullableFilter<"ProductVariant"> | string | null
    sku?: StringFilter<"ProductVariant"> | string
    stock?: IntFilter<"ProductVariant"> | number
    OrderItem?: OrderItemListRelationFilter
    StockHold?: StockHoldListRelationFilter
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type ProductVariantOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    size?: SortOrder
    color?: SortOrderInput | SortOrder
    sku?: SortOrder
    stock?: SortOrder
    OrderItem?: OrderItemOrderByRelationAggregateInput
    StockHold?: StockHoldOrderByRelationAggregateInput
    Product?: ProductOrderByWithRelationInput
  }

  export type ProductVariantWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sku?: string
    AND?: ProductVariantWhereInput | ProductVariantWhereInput[]
    OR?: ProductVariantWhereInput[]
    NOT?: ProductVariantWhereInput | ProductVariantWhereInput[]
    productId?: StringFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    color?: StringNullableFilter<"ProductVariant"> | string | null
    stock?: IntFilter<"ProductVariant"> | number
    OrderItem?: OrderItemListRelationFilter
    StockHold?: StockHoldListRelationFilter
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id" | "sku">

  export type ProductVariantOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    size?: SortOrder
    color?: SortOrderInput | SortOrder
    sku?: SortOrder
    stock?: SortOrder
    _count?: ProductVariantCountOrderByAggregateInput
    _avg?: ProductVariantAvgOrderByAggregateInput
    _max?: ProductVariantMaxOrderByAggregateInput
    _min?: ProductVariantMinOrderByAggregateInput
    _sum?: ProductVariantSumOrderByAggregateInput
  }

  export type ProductVariantScalarWhereWithAggregatesInput = {
    AND?: ProductVariantScalarWhereWithAggregatesInput | ProductVariantScalarWhereWithAggregatesInput[]
    OR?: ProductVariantScalarWhereWithAggregatesInput[]
    NOT?: ProductVariantScalarWhereWithAggregatesInput | ProductVariantScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProductVariant"> | string
    productId?: StringWithAggregatesFilter<"ProductVariant"> | string
    size?: StringWithAggregatesFilter<"ProductVariant"> | string
    color?: StringNullableWithAggregatesFilter<"ProductVariant"> | string | null
    sku?: StringWithAggregatesFilter<"ProductVariant"> | string
    stock?: IntWithAggregatesFilter<"ProductVariant"> | number
  }

  export type StockHoldWhereInput = {
    AND?: StockHoldWhereInput | StockHoldWhereInput[]
    OR?: StockHoldWhereInput[]
    NOT?: StockHoldWhereInput | StockHoldWhereInput[]
    id?: StringFilter<"StockHold"> | string
    variantId?: StringFilter<"StockHold"> | string
    quantity?: IntFilter<"StockHold"> | number
    orderId?: StringFilter<"StockHold"> | string
    expiresAt?: DateTimeFilter<"StockHold"> | Date | string
    createdAt?: DateTimeFilter<"StockHold"> | Date | string
    Order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    ProductVariant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }

  export type StockHoldOrderByWithRelationInput = {
    id?: SortOrder
    variantId?: SortOrder
    quantity?: SortOrder
    orderId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    Order?: OrderOrderByWithRelationInput
    ProductVariant?: ProductVariantOrderByWithRelationInput
  }

  export type StockHoldWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: StockHoldWhereInput | StockHoldWhereInput[]
    OR?: StockHoldWhereInput[]
    NOT?: StockHoldWhereInput | StockHoldWhereInput[]
    variantId?: StringFilter<"StockHold"> | string
    quantity?: IntFilter<"StockHold"> | number
    orderId?: StringFilter<"StockHold"> | string
    expiresAt?: DateTimeFilter<"StockHold"> | Date | string
    createdAt?: DateTimeFilter<"StockHold"> | Date | string
    Order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    ProductVariant?: XOR<ProductVariantScalarRelationFilter, ProductVariantWhereInput>
  }, "id">

  export type StockHoldOrderByWithAggregationInput = {
    id?: SortOrder
    variantId?: SortOrder
    quantity?: SortOrder
    orderId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: StockHoldCountOrderByAggregateInput
    _avg?: StockHoldAvgOrderByAggregateInput
    _max?: StockHoldMaxOrderByAggregateInput
    _min?: StockHoldMinOrderByAggregateInput
    _sum?: StockHoldSumOrderByAggregateInput
  }

  export type StockHoldScalarWhereWithAggregatesInput = {
    AND?: StockHoldScalarWhereWithAggregatesInput | StockHoldScalarWhereWithAggregatesInput[]
    OR?: StockHoldScalarWhereWithAggregatesInput[]
    NOT?: StockHoldScalarWhereWithAggregatesInput | StockHoldScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"StockHold"> | string
    variantId?: StringWithAggregatesFilter<"StockHold"> | string
    quantity?: IntWithAggregatesFilter<"StockHold"> | number
    orderId?: StringWithAggregatesFilter<"StockHold"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"StockHold"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"StockHold"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    phoneNumber?: StringNullableFilter<"User"> | string | null
    instagramHandle?: StringNullableFilter<"User"> | string | null
    firebaseUid?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    Order?: OrderListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    instagramHandle?: SortOrderInput | SortOrder
    firebaseUid?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    Order?: OrderOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    firebaseUid?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    phoneNumber?: StringNullableFilter<"User"> | string | null
    instagramHandle?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    Order?: OrderListRelationFilter
  }, "id" | "email" | "firebaseUid">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    instagramHandle?: SortOrderInput | SortOrder
    firebaseUid?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    phoneNumber?: StringNullableWithAggregatesFilter<"User"> | string | null
    instagramHandle?: StringNullableWithAggregatesFilter<"User"> | string | null
    firebaseUid?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type WebhookLogWhereInput = {
    AND?: WebhookLogWhereInput | WebhookLogWhereInput[]
    OR?: WebhookLogWhereInput[]
    NOT?: WebhookLogWhereInput | WebhookLogWhereInput[]
    id?: StringFilter<"WebhookLog"> | string
    paymentIntentId?: StringFilter<"WebhookLog"> | string
    eventType?: StringFilter<"WebhookLog"> | string
    processedAt?: DateTimeFilter<"WebhookLog"> | Date | string
    orderId?: StringNullableFilter<"WebhookLog"> | string | null
    Order?: XOR<OrderNullableScalarRelationFilter, OrderWhereInput> | null
  }

  export type WebhookLogOrderByWithRelationInput = {
    id?: SortOrder
    paymentIntentId?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    orderId?: SortOrderInput | SortOrder
    Order?: OrderOrderByWithRelationInput
  }

  export type WebhookLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    paymentIntentId?: string
    AND?: WebhookLogWhereInput | WebhookLogWhereInput[]
    OR?: WebhookLogWhereInput[]
    NOT?: WebhookLogWhereInput | WebhookLogWhereInput[]
    eventType?: StringFilter<"WebhookLog"> | string
    processedAt?: DateTimeFilter<"WebhookLog"> | Date | string
    orderId?: StringNullableFilter<"WebhookLog"> | string | null
    Order?: XOR<OrderNullableScalarRelationFilter, OrderWhereInput> | null
  }, "id" | "paymentIntentId">

  export type WebhookLogOrderByWithAggregationInput = {
    id?: SortOrder
    paymentIntentId?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    orderId?: SortOrderInput | SortOrder
    _count?: WebhookLogCountOrderByAggregateInput
    _max?: WebhookLogMaxOrderByAggregateInput
    _min?: WebhookLogMinOrderByAggregateInput
  }

  export type WebhookLogScalarWhereWithAggregatesInput = {
    AND?: WebhookLogScalarWhereWithAggregatesInput | WebhookLogScalarWhereWithAggregatesInput[]
    OR?: WebhookLogScalarWhereWithAggregatesInput[]
    NOT?: WebhookLogScalarWhereWithAggregatesInput | WebhookLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WebhookLog"> | string
    paymentIntentId?: StringWithAggregatesFilter<"WebhookLog"> | string
    eventType?: StringWithAggregatesFilter<"WebhookLog"> | string
    processedAt?: DateTimeWithAggregatesFilter<"WebhookLog"> | Date | string
    orderId?: StringNullableWithAggregatesFilter<"WebhookLog"> | string | null
  }

  export type ProductArchiveWhereInput = {
    AND?: ProductArchiveWhereInput | ProductArchiveWhereInput[]
    OR?: ProductArchiveWhereInput[]
    NOT?: ProductArchiveWhereInput | ProductArchiveWhereInput[]
    id?: StringFilter<"ProductArchive"> | string
    productId?: StringFilter<"ProductArchive"> | string
    scope?: StringFilter<"ProductArchive"> | string
    snapshot?: JsonFilter<"ProductArchive">
    archivedAt?: DateTimeFilter<"ProductArchive"> | Date | string
    archivedBy?: StringNullableFilter<"ProductArchive"> | string | null
    restoredAt?: DateTimeNullableFilter<"ProductArchive"> | Date | string | null
    restoredBy?: StringNullableFilter<"ProductArchive"> | string | null
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type ProductArchiveOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    scope?: SortOrder
    snapshot?: SortOrder
    archivedAt?: SortOrder
    archivedBy?: SortOrderInput | SortOrder
    restoredAt?: SortOrderInput | SortOrder
    restoredBy?: SortOrderInput | SortOrder
    Product?: ProductOrderByWithRelationInput
  }

  export type ProductArchiveWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProductArchiveWhereInput | ProductArchiveWhereInput[]
    OR?: ProductArchiveWhereInput[]
    NOT?: ProductArchiveWhereInput | ProductArchiveWhereInput[]
    productId?: StringFilter<"ProductArchive"> | string
    scope?: StringFilter<"ProductArchive"> | string
    snapshot?: JsonFilter<"ProductArchive">
    archivedAt?: DateTimeFilter<"ProductArchive"> | Date | string
    archivedBy?: StringNullableFilter<"ProductArchive"> | string | null
    restoredAt?: DateTimeNullableFilter<"ProductArchive"> | Date | string | null
    restoredBy?: StringNullableFilter<"ProductArchive"> | string | null
    Product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id">

  export type ProductArchiveOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    scope?: SortOrder
    snapshot?: SortOrder
    archivedAt?: SortOrder
    archivedBy?: SortOrderInput | SortOrder
    restoredAt?: SortOrderInput | SortOrder
    restoredBy?: SortOrderInput | SortOrder
    _count?: ProductArchiveCountOrderByAggregateInput
    _max?: ProductArchiveMaxOrderByAggregateInput
    _min?: ProductArchiveMinOrderByAggregateInput
  }

  export type ProductArchiveScalarWhereWithAggregatesInput = {
    AND?: ProductArchiveScalarWhereWithAggregatesInput | ProductArchiveScalarWhereWithAggregatesInput[]
    OR?: ProductArchiveScalarWhereWithAggregatesInput[]
    NOT?: ProductArchiveScalarWhereWithAggregatesInput | ProductArchiveScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProductArchive"> | string
    productId?: StringWithAggregatesFilter<"ProductArchive"> | string
    scope?: StringWithAggregatesFilter<"ProductArchive"> | string
    snapshot?: JsonWithAggregatesFilter<"ProductArchive">
    archivedAt?: DateTimeWithAggregatesFilter<"ProductArchive"> | Date | string
    archivedBy?: StringNullableWithAggregatesFilter<"ProductArchive"> | string | null
    restoredAt?: DateTimeNullableWithAggregatesFilter<"ProductArchive"> | Date | string | null
    restoredBy?: StringNullableWithAggregatesFilter<"ProductArchive"> | string | null
  }

  export type PosLoginGuardWhereInput = {
    AND?: PosLoginGuardWhereInput | PosLoginGuardWhereInput[]
    OR?: PosLoginGuardWhereInput[]
    NOT?: PosLoginGuardWhereInput | PosLoginGuardWhereInput[]
    key?: StringFilter<"PosLoginGuard"> | string
    failures?: IntFilter<"PosLoginGuard"> | number
    windowStart?: DateTimeFilter<"PosLoginGuard"> | Date | string
    lockedUntil?: DateTimeNullableFilter<"PosLoginGuard"> | Date | string | null
  }

  export type PosLoginGuardOrderByWithRelationInput = {
    key?: SortOrder
    failures?: SortOrder
    windowStart?: SortOrder
    lockedUntil?: SortOrderInput | SortOrder
  }

  export type PosLoginGuardWhereUniqueInput = Prisma.AtLeast<{
    key?: string
    AND?: PosLoginGuardWhereInput | PosLoginGuardWhereInput[]
    OR?: PosLoginGuardWhereInput[]
    NOT?: PosLoginGuardWhereInput | PosLoginGuardWhereInput[]
    failures?: IntFilter<"PosLoginGuard"> | number
    windowStart?: DateTimeFilter<"PosLoginGuard"> | Date | string
    lockedUntil?: DateTimeNullableFilter<"PosLoginGuard"> | Date | string | null
  }, "key">

  export type PosLoginGuardOrderByWithAggregationInput = {
    key?: SortOrder
    failures?: SortOrder
    windowStart?: SortOrder
    lockedUntil?: SortOrderInput | SortOrder
    _count?: PosLoginGuardCountOrderByAggregateInput
    _avg?: PosLoginGuardAvgOrderByAggregateInput
    _max?: PosLoginGuardMaxOrderByAggregateInput
    _min?: PosLoginGuardMinOrderByAggregateInput
    _sum?: PosLoginGuardSumOrderByAggregateInput
  }

  export type PosLoginGuardScalarWhereWithAggregatesInput = {
    AND?: PosLoginGuardScalarWhereWithAggregatesInput | PosLoginGuardScalarWhereWithAggregatesInput[]
    OR?: PosLoginGuardScalarWhereWithAggregatesInput[]
    NOT?: PosLoginGuardScalarWhereWithAggregatesInput | PosLoginGuardScalarWhereWithAggregatesInput[]
    key?: StringWithAggregatesFilter<"PosLoginGuard"> | string
    failures?: IntWithAggregatesFilter<"PosLoginGuard"> | number
    windowStart?: DateTimeWithAggregatesFilter<"PosLoginGuard"> | Date | string
    lockedUntil?: DateTimeNullableWithAggregatesFilter<"PosLoginGuard"> | Date | string | null
  }

  export type PosPasskeyWhereInput = {
    AND?: PosPasskeyWhereInput | PosPasskeyWhereInput[]
    OR?: PosPasskeyWhereInput[]
    NOT?: PosPasskeyWhereInput | PosPasskeyWhereInput[]
    id?: StringFilter<"PosPasskey"> | string
    credentialId?: StringFilter<"PosPasskey"> | string
    publicKey?: BytesFilter<"PosPasskey"> | Uint8Array
    counter?: IntFilter<"PosPasskey"> | number
    transports?: StringNullableListFilter<"PosPasskey">
    personKey?: StringFilter<"PosPasskey"> | string
    personName?: StringFilter<"PosPasskey"> | string
    deviceLabel?: StringNullableFilter<"PosPasskey"> | string | null
    createdAt?: DateTimeFilter<"PosPasskey"> | Date | string
    createdBy?: StringNullableFilter<"PosPasskey"> | string | null
    lastUsedAt?: DateTimeNullableFilter<"PosPasskey"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"PosPasskey"> | Date | string | null
    revokedBy?: StringNullableFilter<"PosPasskey"> | string | null
  }

  export type PosPasskeyOrderByWithRelationInput = {
    id?: SortOrder
    credentialId?: SortOrder
    publicKey?: SortOrder
    counter?: SortOrder
    transports?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    deviceLabel?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    lastUsedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    revokedBy?: SortOrderInput | SortOrder
  }

  export type PosPasskeyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    credentialId?: string
    AND?: PosPasskeyWhereInput | PosPasskeyWhereInput[]
    OR?: PosPasskeyWhereInput[]
    NOT?: PosPasskeyWhereInput | PosPasskeyWhereInput[]
    publicKey?: BytesFilter<"PosPasskey"> | Uint8Array
    counter?: IntFilter<"PosPasskey"> | number
    transports?: StringNullableListFilter<"PosPasskey">
    personKey?: StringFilter<"PosPasskey"> | string
    personName?: StringFilter<"PosPasskey"> | string
    deviceLabel?: StringNullableFilter<"PosPasskey"> | string | null
    createdAt?: DateTimeFilter<"PosPasskey"> | Date | string
    createdBy?: StringNullableFilter<"PosPasskey"> | string | null
    lastUsedAt?: DateTimeNullableFilter<"PosPasskey"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"PosPasskey"> | Date | string | null
    revokedBy?: StringNullableFilter<"PosPasskey"> | string | null
  }, "id" | "credentialId">

  export type PosPasskeyOrderByWithAggregationInput = {
    id?: SortOrder
    credentialId?: SortOrder
    publicKey?: SortOrder
    counter?: SortOrder
    transports?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    deviceLabel?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    lastUsedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    revokedBy?: SortOrderInput | SortOrder
    _count?: PosPasskeyCountOrderByAggregateInput
    _avg?: PosPasskeyAvgOrderByAggregateInput
    _max?: PosPasskeyMaxOrderByAggregateInput
    _min?: PosPasskeyMinOrderByAggregateInput
    _sum?: PosPasskeySumOrderByAggregateInput
  }

  export type PosPasskeyScalarWhereWithAggregatesInput = {
    AND?: PosPasskeyScalarWhereWithAggregatesInput | PosPasskeyScalarWhereWithAggregatesInput[]
    OR?: PosPasskeyScalarWhereWithAggregatesInput[]
    NOT?: PosPasskeyScalarWhereWithAggregatesInput | PosPasskeyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PosPasskey"> | string
    credentialId?: StringWithAggregatesFilter<"PosPasskey"> | string
    publicKey?: BytesWithAggregatesFilter<"PosPasskey"> | Uint8Array
    counter?: IntWithAggregatesFilter<"PosPasskey"> | number
    transports?: StringNullableListFilter<"PosPasskey">
    personKey?: StringWithAggregatesFilter<"PosPasskey"> | string
    personName?: StringWithAggregatesFilter<"PosPasskey"> | string
    deviceLabel?: StringNullableWithAggregatesFilter<"PosPasskey"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PosPasskey"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"PosPasskey"> | string | null
    lastUsedAt?: DateTimeNullableWithAggregatesFilter<"PosPasskey"> | Date | string | null
    revokedAt?: DateTimeNullableWithAggregatesFilter<"PosPasskey"> | Date | string | null
    revokedBy?: StringNullableWithAggregatesFilter<"PosPasskey"> | string | null
  }

  export type PosPasskeyInviteWhereInput = {
    AND?: PosPasskeyInviteWhereInput | PosPasskeyInviteWhereInput[]
    OR?: PosPasskeyInviteWhereInput[]
    NOT?: PosPasskeyInviteWhereInput | PosPasskeyInviteWhereInput[]
    id?: StringFilter<"PosPasskeyInvite"> | string
    tokenHash?: StringFilter<"PosPasskeyInvite"> | string
    personKey?: StringFilter<"PosPasskeyInvite"> | string
    personName?: StringFilter<"PosPasskeyInvite"> | string
    createdBy?: StringNullableFilter<"PosPasskeyInvite"> | string | null
    createdAt?: DateTimeFilter<"PosPasskeyInvite"> | Date | string
    expiresAt?: DateTimeFilter<"PosPasskeyInvite"> | Date | string
    challenge?: StringNullableFilter<"PosPasskeyInvite"> | string | null
    usedAt?: DateTimeNullableFilter<"PosPasskeyInvite"> | Date | string | null
  }

  export type PosPasskeyInviteOrderByWithRelationInput = {
    id?: SortOrder
    tokenHash?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    challenge?: SortOrderInput | SortOrder
    usedAt?: SortOrderInput | SortOrder
  }

  export type PosPasskeyInviteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tokenHash?: string
    AND?: PosPasskeyInviteWhereInput | PosPasskeyInviteWhereInput[]
    OR?: PosPasskeyInviteWhereInput[]
    NOT?: PosPasskeyInviteWhereInput | PosPasskeyInviteWhereInput[]
    personKey?: StringFilter<"PosPasskeyInvite"> | string
    personName?: StringFilter<"PosPasskeyInvite"> | string
    createdBy?: StringNullableFilter<"PosPasskeyInvite"> | string | null
    createdAt?: DateTimeFilter<"PosPasskeyInvite"> | Date | string
    expiresAt?: DateTimeFilter<"PosPasskeyInvite"> | Date | string
    challenge?: StringNullableFilter<"PosPasskeyInvite"> | string | null
    usedAt?: DateTimeNullableFilter<"PosPasskeyInvite"> | Date | string | null
  }, "id" | "tokenHash">

  export type PosPasskeyInviteOrderByWithAggregationInput = {
    id?: SortOrder
    tokenHash?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    challenge?: SortOrderInput | SortOrder
    usedAt?: SortOrderInput | SortOrder
    _count?: PosPasskeyInviteCountOrderByAggregateInput
    _max?: PosPasskeyInviteMaxOrderByAggregateInput
    _min?: PosPasskeyInviteMinOrderByAggregateInput
  }

  export type PosPasskeyInviteScalarWhereWithAggregatesInput = {
    AND?: PosPasskeyInviteScalarWhereWithAggregatesInput | PosPasskeyInviteScalarWhereWithAggregatesInput[]
    OR?: PosPasskeyInviteScalarWhereWithAggregatesInput[]
    NOT?: PosPasskeyInviteScalarWhereWithAggregatesInput | PosPasskeyInviteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PosPasskeyInvite"> | string
    tokenHash?: StringWithAggregatesFilter<"PosPasskeyInvite"> | string
    personKey?: StringWithAggregatesFilter<"PosPasskeyInvite"> | string
    personName?: StringWithAggregatesFilter<"PosPasskeyInvite"> | string
    createdBy?: StringNullableWithAggregatesFilter<"PosPasskeyInvite"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PosPasskeyInvite"> | Date | string
    expiresAt?: DateTimeWithAggregatesFilter<"PosPasskeyInvite"> | Date | string
    challenge?: StringNullableWithAggregatesFilter<"PosPasskeyInvite"> | string | null
    usedAt?: DateTimeNullableWithAggregatesFilter<"PosPasskeyInvite"> | Date | string | null
  }

  export type DropCreateInput = {
    id?: string
    name: string
    description?: string | null
    startDate: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    password?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    Product?: ProductCreateNestedManyWithoutDropInput
  }

  export type DropUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    startDate: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    password?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    Product?: ProductUncheckedCreateNestedManyWithoutDropInput
  }

  export type DropUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Product?: ProductUpdateManyWithoutDropNestedInput
  }

  export type DropUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Product?: ProductUncheckedUpdateManyWithoutDropNestedInput
  }

  export type DropCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    startDate: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    password?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DropUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DropUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    User: UserCreateNestedOneWithoutOrderInput
    OrderItem?: OrderItemCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateInput = {
    id?: string
    orderNumber: string
    userId: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogUncheckedCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    User?: UserUpdateOneRequiredWithoutOrderNestedInput
    OrderItem?: OrderItemUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUncheckedUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateManyInput = {
    id?: string
    orderNumber: string
    userId: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type OrderItemCreateInput = {
    id?: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
    Order: OrderCreateNestedOneWithoutOrderItemInput
    Product: ProductCreateNestedOneWithoutOrderItemInput
    ProductVariant?: ProductVariantCreateNestedOneWithoutOrderItemInput
  }

  export type OrderItemUncheckedCreateInput = {
    id?: string
    orderId: string
    productId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Order?: OrderUpdateOneRequiredWithoutOrderItemNestedInput
    Product?: ProductUpdateOneRequiredWithoutOrderItemNestedInput
    ProductVariant?: ProductVariantUpdateOneWithoutOrderItemNestedInput
  }

  export type OrderItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type OrderItemCreateManyInput = {
    id?: string
    orderId: string
    productId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductCreateInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    OrderItem?: OrderItemCreateNestedManyWithoutProductInput
    Drop?: DropCreateNestedOneWithoutProductInput
    ProductVariant?: ProductVariantCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    dropId?: string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductInput
    ProductVariant?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    OrderItem?: OrderItemUpdateManyWithoutProductNestedInput
    Drop?: DropUpdateOneWithoutProductNestedInput
    ProductVariant?: ProductVariantUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    dropId?: NullableStringFieldUpdateOperationsInput | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductNestedInput
    ProductVariant?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    dropId?: string | null
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    dropId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductVariantCreateInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemCreateNestedManyWithoutProductVariantInput
    StockHold?: StockHoldCreateNestedManyWithoutProductVariantInput
    Product: ProductCreateNestedOneWithoutProductVariantInput
  }

  export type ProductVariantUncheckedCreateInput = {
    id?: string
    productId: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductVariantInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutProductVariantInput
  }

  export type ProductVariantUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUpdateManyWithoutProductVariantNestedInput
    StockHold?: StockHoldUpdateManyWithoutProductVariantNestedInput
    Product?: ProductUpdateOneRequiredWithoutProductVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductVariantNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutProductVariantNestedInput
  }

  export type ProductVariantCreateManyInput = {
    id?: string
    productId: string
    size: string
    color?: string | null
    sku: string
    stock?: number
  }

  export type ProductVariantUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
  }

  export type ProductVariantUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
  }

  export type StockHoldCreateInput = {
    id?: string
    quantity: number
    expiresAt: Date | string
    createdAt?: Date | string
    Order: OrderCreateNestedOneWithoutStockHoldInput
    ProductVariant: ProductVariantCreateNestedOneWithoutStockHoldInput
  }

  export type StockHoldUncheckedCreateInput = {
    id?: string
    variantId: string
    quantity: number
    orderId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type StockHoldUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Order?: OrderUpdateOneRequiredWithoutStockHoldNestedInput
    ProductVariant?: ProductVariantUpdateOneRequiredWithoutStockHoldNestedInput
  }

  export type StockHoldUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    orderId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockHoldCreateManyInput = {
    id?: string
    variantId: string
    quantity: number
    orderId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type StockHoldUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockHoldUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    orderId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    name?: string | null
    phoneNumber?: string | null
    instagramHandle?: string | null
    firebaseUid?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    Order?: OrderCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    name?: string | null
    phoneNumber?: string | null
    instagramHandle?: string | null
    firebaseUid?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    Order?: OrderUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Order?: OrderUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Order?: OrderUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    name?: string | null
    phoneNumber?: string | null
    instagramHandle?: string | null
    firebaseUid?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookLogCreateInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
    Order?: OrderCreateNestedOneWithoutWebhookLogInput
  }

  export type WebhookLogUncheckedCreateInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
    orderId?: string | null
  }

  export type WebhookLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Order?: OrderUpdateOneWithoutWebhookLogNestedInput
  }

  export type WebhookLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WebhookLogCreateManyInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
    orderId?: string | null
  }

  export type WebhookLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductArchiveCreateInput = {
    id?: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
    Product: ProductCreateNestedOneWithoutProductArchiveInput
  }

  export type ProductArchiveUncheckedCreateInput = {
    id?: string
    productId: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
  }

  export type ProductArchiveUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
    Product?: ProductUpdateOneRequiredWithoutProductArchiveNestedInput
  }

  export type ProductArchiveUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductArchiveCreateManyInput = {
    id?: string
    productId: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
  }

  export type ProductArchiveUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductArchiveUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PosLoginGuardCreateInput = {
    key: string
    failures?: number
    windowStart: Date | string
    lockedUntil?: Date | string | null
  }

  export type PosLoginGuardUncheckedCreateInput = {
    key: string
    failures?: number
    windowStart: Date | string
    lockedUntil?: Date | string | null
  }

  export type PosLoginGuardUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    failures?: IntFieldUpdateOperationsInput | number
    windowStart?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosLoginGuardUncheckedUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    failures?: IntFieldUpdateOperationsInput | number
    windowStart?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosLoginGuardCreateManyInput = {
    key: string
    failures?: number
    windowStart: Date | string
    lockedUntil?: Date | string | null
  }

  export type PosLoginGuardUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    failures?: IntFieldUpdateOperationsInput | number
    windowStart?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosLoginGuardUncheckedUpdateManyInput = {
    key?: StringFieldUpdateOperationsInput | string
    failures?: IntFieldUpdateOperationsInput | number
    windowStart?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosPasskeyCreateInput = {
    id?: string
    credentialId: string
    publicKey: Uint8Array
    counter?: number
    transports?: PosPasskeyCreatetransportsInput | string[]
    personKey: string
    personName: string
    deviceLabel?: string | null
    createdAt?: Date | string
    createdBy?: string | null
    lastUsedAt?: Date | string | null
    revokedAt?: Date | string | null
    revokedBy?: string | null
  }

  export type PosPasskeyUncheckedCreateInput = {
    id?: string
    credentialId: string
    publicKey: Uint8Array
    counter?: number
    transports?: PosPasskeyCreatetransportsInput | string[]
    personKey: string
    personName: string
    deviceLabel?: string | null
    createdAt?: Date | string
    createdBy?: string | null
    lastUsedAt?: Date | string | null
    revokedAt?: Date | string | null
    revokedBy?: string | null
  }

  export type PosPasskeyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    credentialId?: StringFieldUpdateOperationsInput | string
    publicKey?: BytesFieldUpdateOperationsInput | Uint8Array
    counter?: IntFieldUpdateOperationsInput | number
    transports?: PosPasskeyUpdatetransportsInput | string[]
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    deviceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    lastUsedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PosPasskeyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    credentialId?: StringFieldUpdateOperationsInput | string
    publicKey?: BytesFieldUpdateOperationsInput | Uint8Array
    counter?: IntFieldUpdateOperationsInput | number
    transports?: PosPasskeyUpdatetransportsInput | string[]
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    deviceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    lastUsedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PosPasskeyCreateManyInput = {
    id?: string
    credentialId: string
    publicKey: Uint8Array
    counter?: number
    transports?: PosPasskeyCreatetransportsInput | string[]
    personKey: string
    personName: string
    deviceLabel?: string | null
    createdAt?: Date | string
    createdBy?: string | null
    lastUsedAt?: Date | string | null
    revokedAt?: Date | string | null
    revokedBy?: string | null
  }

  export type PosPasskeyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    credentialId?: StringFieldUpdateOperationsInput | string
    publicKey?: BytesFieldUpdateOperationsInput | Uint8Array
    counter?: IntFieldUpdateOperationsInput | number
    transports?: PosPasskeyUpdatetransportsInput | string[]
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    deviceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    lastUsedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PosPasskeyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    credentialId?: StringFieldUpdateOperationsInput | string
    publicKey?: BytesFieldUpdateOperationsInput | Uint8Array
    counter?: IntFieldUpdateOperationsInput | number
    transports?: PosPasskeyUpdatetransportsInput | string[]
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    deviceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    lastUsedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PosPasskeyInviteCreateInput = {
    id?: string
    tokenHash: string
    personKey: string
    personName: string
    createdBy?: string | null
    createdAt?: Date | string
    expiresAt: Date | string
    challenge?: string | null
    usedAt?: Date | string | null
  }

  export type PosPasskeyInviteUncheckedCreateInput = {
    id?: string
    tokenHash: string
    personKey: string
    personName: string
    createdBy?: string | null
    createdAt?: Date | string
    expiresAt: Date | string
    challenge?: string | null
    usedAt?: Date | string | null
  }

  export type PosPasskeyInviteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenge?: NullableStringFieldUpdateOperationsInput | string | null
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosPasskeyInviteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenge?: NullableStringFieldUpdateOperationsInput | string | null
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosPasskeyInviteCreateManyInput = {
    id?: string
    tokenHash: string
    personKey: string
    personName: string
    createdBy?: string | null
    createdAt?: Date | string
    expiresAt: Date | string
    challenge?: string | null
    usedAt?: Date | string | null
  }

  export type PosPasskeyInviteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenge?: NullableStringFieldUpdateOperationsInput | string | null
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PosPasskeyInviteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    personKey?: StringFieldUpdateOperationsInput | string
    personName?: StringFieldUpdateOperationsInput | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenge?: NullableStringFieldUpdateOperationsInput | string | null
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ProductListRelationFilter = {
    every?: ProductWhereInput
    some?: ProductWhereInput
    none?: ProductWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DropCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DropMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DropMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    isActive?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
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

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type OrderItemListRelationFilter = {
    every?: OrderItemWhereInput
    some?: OrderItemWhereInput
    none?: OrderItemWhereInput
  }

  export type WebhookLogListRelationFilter = {
    every?: WebhookLogWhereInput
    some?: WebhookLogWhereInput
    none?: WebhookLogWhereInput
  }

  export type StockHoldListRelationFilter = {
    every?: StockHoldWhereInput
    some?: StockHoldWhereInput
    none?: StockHoldWhereInput
  }

  export type OrderItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WebhookLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StockHoldOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    userId?: SortOrder
    status?: SortOrder
    total?: SortOrder
    campaignDiscount?: SortOrder
    campaignName?: SortOrder
    platformFeeAmount?: SortOrder
    connectedAccountId?: SortOrder
    stripePaymentIntentId?: SortOrder
    shippingFirstName?: SortOrder
    shippingLastName?: SortOrder
    shippingEmail?: SortOrder
    shippingPhone?: SortOrder
    shippingAddress?: SortOrder
    shippingCity?: SortOrder
    shippingState?: SortOrder
    shippingZipCode?: SortOrder
    shippingCountry?: SortOrder
    deliveryMethod?: SortOrder
    pickupLocationId?: SortOrder
    pickupLocationName?: SortOrder
    shippingApartment?: SortOrder
    channel?: SortOrder
    paymentMethod?: SortOrder
    stripeTransferId?: SortOrder
    refundedAt?: SortOrder
    stripeRefundId?: SortOrder
    stripeCheckoutSessionId?: SortOrder
    posSoldBy?: SortOrder
    posReaderId?: SortOrder
    posReaderPaymentIntentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    total?: SortOrder
    campaignDiscount?: SortOrder
    platformFeeAmount?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    userId?: SortOrder
    status?: SortOrder
    total?: SortOrder
    campaignDiscount?: SortOrder
    campaignName?: SortOrder
    platformFeeAmount?: SortOrder
    connectedAccountId?: SortOrder
    stripePaymentIntentId?: SortOrder
    shippingFirstName?: SortOrder
    shippingLastName?: SortOrder
    shippingEmail?: SortOrder
    shippingPhone?: SortOrder
    shippingAddress?: SortOrder
    shippingCity?: SortOrder
    shippingState?: SortOrder
    shippingZipCode?: SortOrder
    shippingCountry?: SortOrder
    deliveryMethod?: SortOrder
    pickupLocationId?: SortOrder
    pickupLocationName?: SortOrder
    shippingApartment?: SortOrder
    channel?: SortOrder
    paymentMethod?: SortOrder
    stripeTransferId?: SortOrder
    refundedAt?: SortOrder
    stripeRefundId?: SortOrder
    stripeCheckoutSessionId?: SortOrder
    posSoldBy?: SortOrder
    posReaderId?: SortOrder
    posReaderPaymentIntentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    userId?: SortOrder
    status?: SortOrder
    total?: SortOrder
    campaignDiscount?: SortOrder
    campaignName?: SortOrder
    platformFeeAmount?: SortOrder
    connectedAccountId?: SortOrder
    stripePaymentIntentId?: SortOrder
    shippingFirstName?: SortOrder
    shippingLastName?: SortOrder
    shippingEmail?: SortOrder
    shippingPhone?: SortOrder
    shippingAddress?: SortOrder
    shippingCity?: SortOrder
    shippingState?: SortOrder
    shippingZipCode?: SortOrder
    shippingCountry?: SortOrder
    deliveryMethod?: SortOrder
    pickupLocationId?: SortOrder
    pickupLocationName?: SortOrder
    shippingApartment?: SortOrder
    channel?: SortOrder
    paymentMethod?: SortOrder
    stripeTransferId?: SortOrder
    refundedAt?: SortOrder
    stripeRefundId?: SortOrder
    stripeCheckoutSessionId?: SortOrder
    posSoldBy?: SortOrder
    posReaderId?: SortOrder
    posReaderPaymentIntentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    archivedAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    total?: SortOrder
    campaignDiscount?: SortOrder
    platformFeeAmount?: SortOrder
  }

  export type EnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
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

  export type OrderScalarRelationFilter = {
    is?: OrderWhereInput
    isNot?: OrderWhereInput
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type ProductVariantNullableScalarRelationFilter = {
    is?: ProductVariantWhereInput | null
    isNot?: ProductVariantWhereInput | null
  }

  export type OrderItemCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    variantId?: SortOrder
    sku?: SortOrder
    quantity?: SortOrder
    price?: SortOrder
  }

  export type OrderItemAvgOrderByAggregateInput = {
    quantity?: SortOrder
    price?: SortOrder
  }

  export type OrderItemMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    variantId?: SortOrder
    sku?: SortOrder
    quantity?: SortOrder
    price?: SortOrder
  }

  export type OrderItemMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    productId?: SortOrder
    variantId?: SortOrder
    sku?: SortOrder
    quantity?: SortOrder
    price?: SortOrder
  }

  export type OrderItemSumOrderByAggregateInput = {
    quantity?: SortOrder
    price?: SortOrder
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

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type DropNullableScalarRelationFilter = {
    is?: DropWhereInput | null
    isNot?: DropWhereInput | null
  }

  export type ProductVariantListRelationFilter = {
    every?: ProductVariantWhereInput
    some?: ProductVariantWhereInput
    none?: ProductVariantWhereInput
  }

  export type ProductArchiveListRelationFilter = {
    every?: ProductArchiveWhereInput
    some?: ProductArchiveWhereInput
    none?: ProductArchiveWhereInput
  }

  export type ProductVariantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductArchiveOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    images?: SortOrder
    slug?: SortOrder
    category?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inStock?: SortOrder
    isActive?: SortOrder
    dropId?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    price?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    slug?: SortOrder
    category?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inStock?: SortOrder
    isActive?: SortOrder
    dropId?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    price?: SortOrder
    slug?: SortOrder
    category?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    inStock?: SortOrder
    isActive?: SortOrder
    dropId?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    price?: SortOrder
  }

  export type ProductVariantCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    size?: SortOrder
    color?: SortOrder
    sku?: SortOrder
    stock?: SortOrder
  }

  export type ProductVariantAvgOrderByAggregateInput = {
    stock?: SortOrder
  }

  export type ProductVariantMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    size?: SortOrder
    color?: SortOrder
    sku?: SortOrder
    stock?: SortOrder
  }

  export type ProductVariantMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    size?: SortOrder
    color?: SortOrder
    sku?: SortOrder
    stock?: SortOrder
  }

  export type ProductVariantSumOrderByAggregateInput = {
    stock?: SortOrder
  }

  export type ProductVariantScalarRelationFilter = {
    is?: ProductVariantWhereInput
    isNot?: ProductVariantWhereInput
  }

  export type StockHoldCountOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    quantity?: SortOrder
    orderId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type StockHoldAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type StockHoldMaxOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    quantity?: SortOrder
    orderId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type StockHoldMinOrderByAggregateInput = {
    id?: SortOrder
    variantId?: SortOrder
    quantity?: SortOrder
    orderId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type StockHoldSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type OrderListRelationFilter = {
    every?: OrderWhereInput
    some?: OrderWhereInput
    none?: OrderWhereInput
  }

  export type OrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    phoneNumber?: SortOrder
    instagramHandle?: SortOrder
    firebaseUid?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    phoneNumber?: SortOrder
    instagramHandle?: SortOrder
    firebaseUid?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    phoneNumber?: SortOrder
    instagramHandle?: SortOrder
    firebaseUid?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderNullableScalarRelationFilter = {
    is?: OrderWhereInput | null
    isNot?: OrderWhereInput | null
  }

  export type WebhookLogCountOrderByAggregateInput = {
    id?: SortOrder
    paymentIntentId?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    orderId?: SortOrder
  }

  export type WebhookLogMaxOrderByAggregateInput = {
    id?: SortOrder
    paymentIntentId?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    orderId?: SortOrder
  }

  export type WebhookLogMinOrderByAggregateInput = {
    id?: SortOrder
    paymentIntentId?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    orderId?: SortOrder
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

  export type ProductArchiveCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    scope?: SortOrder
    snapshot?: SortOrder
    archivedAt?: SortOrder
    archivedBy?: SortOrder
    restoredAt?: SortOrder
    restoredBy?: SortOrder
  }

  export type ProductArchiveMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    scope?: SortOrder
    archivedAt?: SortOrder
    archivedBy?: SortOrder
    restoredAt?: SortOrder
    restoredBy?: SortOrder
  }

  export type ProductArchiveMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    scope?: SortOrder
    archivedAt?: SortOrder
    archivedBy?: SortOrder
    restoredAt?: SortOrder
    restoredBy?: SortOrder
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

  export type PosLoginGuardCountOrderByAggregateInput = {
    key?: SortOrder
    failures?: SortOrder
    windowStart?: SortOrder
    lockedUntil?: SortOrder
  }

  export type PosLoginGuardAvgOrderByAggregateInput = {
    failures?: SortOrder
  }

  export type PosLoginGuardMaxOrderByAggregateInput = {
    key?: SortOrder
    failures?: SortOrder
    windowStart?: SortOrder
    lockedUntil?: SortOrder
  }

  export type PosLoginGuardMinOrderByAggregateInput = {
    key?: SortOrder
    failures?: SortOrder
    windowStart?: SortOrder
    lockedUntil?: SortOrder
  }

  export type PosLoginGuardSumOrderByAggregateInput = {
    failures?: SortOrder
  }

  export type BytesFilter<$PrismaModel = never> = {
    equals?: Uint8Array | BytesFieldRefInput<$PrismaModel>
    in?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Uint8Array
  }

  export type PosPasskeyCountOrderByAggregateInput = {
    id?: SortOrder
    credentialId?: SortOrder
    publicKey?: SortOrder
    counter?: SortOrder
    transports?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    deviceLabel?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    lastUsedAt?: SortOrder
    revokedAt?: SortOrder
    revokedBy?: SortOrder
  }

  export type PosPasskeyAvgOrderByAggregateInput = {
    counter?: SortOrder
  }

  export type PosPasskeyMaxOrderByAggregateInput = {
    id?: SortOrder
    credentialId?: SortOrder
    publicKey?: SortOrder
    counter?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    deviceLabel?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    lastUsedAt?: SortOrder
    revokedAt?: SortOrder
    revokedBy?: SortOrder
  }

  export type PosPasskeyMinOrderByAggregateInput = {
    id?: SortOrder
    credentialId?: SortOrder
    publicKey?: SortOrder
    counter?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    deviceLabel?: SortOrder
    createdAt?: SortOrder
    createdBy?: SortOrder
    lastUsedAt?: SortOrder
    revokedAt?: SortOrder
    revokedBy?: SortOrder
  }

  export type PosPasskeySumOrderByAggregateInput = {
    counter?: SortOrder
  }

  export type BytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Uint8Array | BytesFieldRefInput<$PrismaModel>
    in?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Uint8Array
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
  }

  export type PosPasskeyInviteCountOrderByAggregateInput = {
    id?: SortOrder
    tokenHash?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    challenge?: SortOrder
    usedAt?: SortOrder
  }

  export type PosPasskeyInviteMaxOrderByAggregateInput = {
    id?: SortOrder
    tokenHash?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    challenge?: SortOrder
    usedAt?: SortOrder
  }

  export type PosPasskeyInviteMinOrderByAggregateInput = {
    id?: SortOrder
    tokenHash?: SortOrder
    personKey?: SortOrder
    personName?: SortOrder
    createdBy?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    challenge?: SortOrder
    usedAt?: SortOrder
  }

  export type ProductCreateNestedManyWithoutDropInput = {
    create?: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput> | ProductCreateWithoutDropInput[] | ProductUncheckedCreateWithoutDropInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutDropInput | ProductCreateOrConnectWithoutDropInput[]
    createMany?: ProductCreateManyDropInputEnvelope
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
  }

  export type ProductUncheckedCreateNestedManyWithoutDropInput = {
    create?: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput> | ProductCreateWithoutDropInput[] | ProductUncheckedCreateWithoutDropInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutDropInput | ProductCreateOrConnectWithoutDropInput[]
    createMany?: ProductCreateManyDropInputEnvelope
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ProductUpdateManyWithoutDropNestedInput = {
    create?: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput> | ProductCreateWithoutDropInput[] | ProductUncheckedCreateWithoutDropInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutDropInput | ProductCreateOrConnectWithoutDropInput[]
    upsert?: ProductUpsertWithWhereUniqueWithoutDropInput | ProductUpsertWithWhereUniqueWithoutDropInput[]
    createMany?: ProductCreateManyDropInputEnvelope
    set?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    disconnect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    delete?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    update?: ProductUpdateWithWhereUniqueWithoutDropInput | ProductUpdateWithWhereUniqueWithoutDropInput[]
    updateMany?: ProductUpdateManyWithWhereWithoutDropInput | ProductUpdateManyWithWhereWithoutDropInput[]
    deleteMany?: ProductScalarWhereInput | ProductScalarWhereInput[]
  }

  export type ProductUncheckedUpdateManyWithoutDropNestedInput = {
    create?: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput> | ProductCreateWithoutDropInput[] | ProductUncheckedCreateWithoutDropInput[]
    connectOrCreate?: ProductCreateOrConnectWithoutDropInput | ProductCreateOrConnectWithoutDropInput[]
    upsert?: ProductUpsertWithWhereUniqueWithoutDropInput | ProductUpsertWithWhereUniqueWithoutDropInput[]
    createMany?: ProductCreateManyDropInputEnvelope
    set?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    disconnect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    delete?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    connect?: ProductWhereUniqueInput | ProductWhereUniqueInput[]
    update?: ProductUpdateWithWhereUniqueWithoutDropInput | ProductUpdateWithWhereUniqueWithoutDropInput[]
    updateMany?: ProductUpdateManyWithWhereWithoutDropInput | ProductUpdateManyWithWhereWithoutDropInput[]
    deleteMany?: ProductScalarWhereInput | ProductScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutOrderInput = {
    create?: XOR<UserCreateWithoutOrderInput, UserUncheckedCreateWithoutOrderInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrderInput
    connect?: UserWhereUniqueInput
  }

  export type OrderItemCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type WebhookLogCreateNestedManyWithoutOrderInput = {
    create?: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput> | WebhookLogCreateWithoutOrderInput[] | WebhookLogUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: WebhookLogCreateOrConnectWithoutOrderInput | WebhookLogCreateOrConnectWithoutOrderInput[]
    createMany?: WebhookLogCreateManyOrderInputEnvelope
    connect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
  }

  export type StockHoldCreateNestedManyWithoutOrderInput = {
    create?: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput> | StockHoldCreateWithoutOrderInput[] | StockHoldUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutOrderInput | StockHoldCreateOrConnectWithoutOrderInput[]
    createMany?: StockHoldCreateManyOrderInputEnvelope
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
  }

  export type OrderItemUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type WebhookLogUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput> | WebhookLogCreateWithoutOrderInput[] | WebhookLogUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: WebhookLogCreateOrConnectWithoutOrderInput | WebhookLogCreateOrConnectWithoutOrderInput[]
    createMany?: WebhookLogCreateManyOrderInputEnvelope
    connect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
  }

  export type StockHoldUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput> | StockHoldCreateWithoutOrderInput[] | StockHoldUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutOrderInput | StockHoldCreateOrConnectWithoutOrderInput[]
    createMany?: StockHoldCreateManyOrderInputEnvelope
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
  }

  export type EnumOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrderStatus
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

  export type UserUpdateOneRequiredWithoutOrderNestedInput = {
    create?: XOR<UserCreateWithoutOrderInput, UserUncheckedCreateWithoutOrderInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrderInput
    upsert?: UserUpsertWithoutOrderInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrderInput, UserUpdateWithoutOrderInput>, UserUncheckedUpdateWithoutOrderInput>
  }

  export type OrderItemUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutOrderInput | OrderItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutOrderInput | OrderItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutOrderInput | OrderItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type WebhookLogUpdateManyWithoutOrderNestedInput = {
    create?: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput> | WebhookLogCreateWithoutOrderInput[] | WebhookLogUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: WebhookLogCreateOrConnectWithoutOrderInput | WebhookLogCreateOrConnectWithoutOrderInput[]
    upsert?: WebhookLogUpsertWithWhereUniqueWithoutOrderInput | WebhookLogUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: WebhookLogCreateManyOrderInputEnvelope
    set?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    disconnect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    delete?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    connect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    update?: WebhookLogUpdateWithWhereUniqueWithoutOrderInput | WebhookLogUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: WebhookLogUpdateManyWithWhereWithoutOrderInput | WebhookLogUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: WebhookLogScalarWhereInput | WebhookLogScalarWhereInput[]
  }

  export type StockHoldUpdateManyWithoutOrderNestedInput = {
    create?: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput> | StockHoldCreateWithoutOrderInput[] | StockHoldUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutOrderInput | StockHoldCreateOrConnectWithoutOrderInput[]
    upsert?: StockHoldUpsertWithWhereUniqueWithoutOrderInput | StockHoldUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: StockHoldCreateManyOrderInputEnvelope
    set?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    disconnect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    delete?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    update?: StockHoldUpdateWithWhereUniqueWithoutOrderInput | StockHoldUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: StockHoldUpdateManyWithWhereWithoutOrderInput | StockHoldUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
  }

  export type OrderItemUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput> | OrderItemCreateWithoutOrderInput[] | OrderItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutOrderInput | OrderItemCreateOrConnectWithoutOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutOrderInput | OrderItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: OrderItemCreateManyOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutOrderInput | OrderItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutOrderInput | OrderItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type WebhookLogUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput> | WebhookLogCreateWithoutOrderInput[] | WebhookLogUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: WebhookLogCreateOrConnectWithoutOrderInput | WebhookLogCreateOrConnectWithoutOrderInput[]
    upsert?: WebhookLogUpsertWithWhereUniqueWithoutOrderInput | WebhookLogUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: WebhookLogCreateManyOrderInputEnvelope
    set?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    disconnect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    delete?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    connect?: WebhookLogWhereUniqueInput | WebhookLogWhereUniqueInput[]
    update?: WebhookLogUpdateWithWhereUniqueWithoutOrderInput | WebhookLogUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: WebhookLogUpdateManyWithWhereWithoutOrderInput | WebhookLogUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: WebhookLogScalarWhereInput | WebhookLogScalarWhereInput[]
  }

  export type StockHoldUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput> | StockHoldCreateWithoutOrderInput[] | StockHoldUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutOrderInput | StockHoldCreateOrConnectWithoutOrderInput[]
    upsert?: StockHoldUpsertWithWhereUniqueWithoutOrderInput | StockHoldUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: StockHoldCreateManyOrderInputEnvelope
    set?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    disconnect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    delete?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    update?: StockHoldUpdateWithWhereUniqueWithoutOrderInput | StockHoldUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: StockHoldUpdateManyWithWhereWithoutOrderInput | StockHoldUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
  }

  export type OrderCreateNestedOneWithoutOrderItemInput = {
    create?: XOR<OrderCreateWithoutOrderItemInput, OrderUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: OrderCreateOrConnectWithoutOrderItemInput
    connect?: OrderWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutOrderItemInput = {
    create?: XOR<ProductCreateWithoutOrderItemInput, ProductUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: ProductCreateOrConnectWithoutOrderItemInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductVariantCreateNestedOneWithoutOrderItemInput = {
    create?: XOR<ProductVariantCreateWithoutOrderItemInput, ProductVariantUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutOrderItemInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OrderUpdateOneRequiredWithoutOrderItemNestedInput = {
    create?: XOR<OrderCreateWithoutOrderItemInput, OrderUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: OrderCreateOrConnectWithoutOrderItemInput
    upsert?: OrderUpsertWithoutOrderItemInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutOrderItemInput, OrderUpdateWithoutOrderItemInput>, OrderUncheckedUpdateWithoutOrderItemInput>
  }

  export type ProductUpdateOneRequiredWithoutOrderItemNestedInput = {
    create?: XOR<ProductCreateWithoutOrderItemInput, ProductUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: ProductCreateOrConnectWithoutOrderItemInput
    upsert?: ProductUpsertWithoutOrderItemInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutOrderItemInput, ProductUpdateWithoutOrderItemInput>, ProductUncheckedUpdateWithoutOrderItemInput>
  }

  export type ProductVariantUpdateOneWithoutOrderItemNestedInput = {
    create?: XOR<ProductVariantCreateWithoutOrderItemInput, ProductVariantUncheckedCreateWithoutOrderItemInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutOrderItemInput
    upsert?: ProductVariantUpsertWithoutOrderItemInput
    disconnect?: ProductVariantWhereInput | boolean
    delete?: ProductVariantWhereInput | boolean
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutOrderItemInput, ProductVariantUpdateWithoutOrderItemInput>, ProductVariantUncheckedUpdateWithoutOrderItemInput>
  }

  export type ProductCreateimagesInput = {
    set: string[]
  }

  export type OrderItemCreateNestedManyWithoutProductInput = {
    create?: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput> | OrderItemCreateWithoutProductInput[] | OrderItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductInput | OrderItemCreateOrConnectWithoutProductInput[]
    createMany?: OrderItemCreateManyProductInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type DropCreateNestedOneWithoutProductInput = {
    create?: XOR<DropCreateWithoutProductInput, DropUncheckedCreateWithoutProductInput>
    connectOrCreate?: DropCreateOrConnectWithoutProductInput
    connect?: DropWhereUniqueInput
  }

  export type ProductVariantCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
  }

  export type ProductArchiveCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput> | ProductArchiveCreateWithoutProductInput[] | ProductArchiveUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductArchiveCreateOrConnectWithoutProductInput | ProductArchiveCreateOrConnectWithoutProductInput[]
    createMany?: ProductArchiveCreateManyProductInputEnvelope
    connect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
  }

  export type OrderItemUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput> | OrderItemCreateWithoutProductInput[] | OrderItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductInput | OrderItemCreateOrConnectWithoutProductInput[]
    createMany?: OrderItemCreateManyProductInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type ProductVariantUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
  }

  export type ProductArchiveUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput> | ProductArchiveCreateWithoutProductInput[] | ProductArchiveUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductArchiveCreateOrConnectWithoutProductInput | ProductArchiveCreateOrConnectWithoutProductInput[]
    createMany?: ProductArchiveCreateManyProductInputEnvelope
    connect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
  }

  export type ProductUpdateimagesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type OrderItemUpdateManyWithoutProductNestedInput = {
    create?: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput> | OrderItemCreateWithoutProductInput[] | OrderItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductInput | OrderItemCreateOrConnectWithoutProductInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutProductInput | OrderItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: OrderItemCreateManyProductInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutProductInput | OrderItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutProductInput | OrderItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type DropUpdateOneWithoutProductNestedInput = {
    create?: XOR<DropCreateWithoutProductInput, DropUncheckedCreateWithoutProductInput>
    connectOrCreate?: DropCreateOrConnectWithoutProductInput
    upsert?: DropUpsertWithoutProductInput
    disconnect?: DropWhereInput | boolean
    delete?: DropWhereInput | boolean
    connect?: DropWhereUniqueInput
    update?: XOR<XOR<DropUpdateToOneWithWhereWithoutProductInput, DropUpdateWithoutProductInput>, DropUncheckedUpdateWithoutProductInput>
  }

  export type ProductVariantUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    upsert?: ProductVariantUpsertWithWhereUniqueWithoutProductInput | ProductVariantUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    set?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    disconnect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    delete?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    update?: ProductVariantUpdateWithWhereUniqueWithoutProductInput | ProductVariantUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductVariantUpdateManyWithWhereWithoutProductInput | ProductVariantUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
  }

  export type ProductArchiveUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput> | ProductArchiveCreateWithoutProductInput[] | ProductArchiveUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductArchiveCreateOrConnectWithoutProductInput | ProductArchiveCreateOrConnectWithoutProductInput[]
    upsert?: ProductArchiveUpsertWithWhereUniqueWithoutProductInput | ProductArchiveUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductArchiveCreateManyProductInputEnvelope
    set?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    disconnect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    delete?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    connect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    update?: ProductArchiveUpdateWithWhereUniqueWithoutProductInput | ProductArchiveUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductArchiveUpdateManyWithWhereWithoutProductInput | ProductArchiveUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductArchiveScalarWhereInput | ProductArchiveScalarWhereInput[]
  }

  export type OrderItemUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput> | OrderItemCreateWithoutProductInput[] | OrderItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductInput | OrderItemCreateOrConnectWithoutProductInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutProductInput | OrderItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: OrderItemCreateManyProductInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutProductInput | OrderItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutProductInput | OrderItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type ProductVariantUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput> | ProductVariantCreateWithoutProductInput[] | ProductVariantUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductVariantCreateOrConnectWithoutProductInput | ProductVariantCreateOrConnectWithoutProductInput[]
    upsert?: ProductVariantUpsertWithWhereUniqueWithoutProductInput | ProductVariantUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductVariantCreateManyProductInputEnvelope
    set?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    disconnect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    delete?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    connect?: ProductVariantWhereUniqueInput | ProductVariantWhereUniqueInput[]
    update?: ProductVariantUpdateWithWhereUniqueWithoutProductInput | ProductVariantUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductVariantUpdateManyWithWhereWithoutProductInput | ProductVariantUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
  }

  export type ProductArchiveUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput> | ProductArchiveCreateWithoutProductInput[] | ProductArchiveUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductArchiveCreateOrConnectWithoutProductInput | ProductArchiveCreateOrConnectWithoutProductInput[]
    upsert?: ProductArchiveUpsertWithWhereUniqueWithoutProductInput | ProductArchiveUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductArchiveCreateManyProductInputEnvelope
    set?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    disconnect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    delete?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    connect?: ProductArchiveWhereUniqueInput | ProductArchiveWhereUniqueInput[]
    update?: ProductArchiveUpdateWithWhereUniqueWithoutProductInput | ProductArchiveUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductArchiveUpdateManyWithWhereWithoutProductInput | ProductArchiveUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductArchiveScalarWhereInput | ProductArchiveScalarWhereInput[]
  }

  export type OrderItemCreateNestedManyWithoutProductVariantInput = {
    create?: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput> | OrderItemCreateWithoutProductVariantInput[] | OrderItemUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductVariantInput | OrderItemCreateOrConnectWithoutProductVariantInput[]
    createMany?: OrderItemCreateManyProductVariantInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type StockHoldCreateNestedManyWithoutProductVariantInput = {
    create?: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput> | StockHoldCreateWithoutProductVariantInput[] | StockHoldUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutProductVariantInput | StockHoldCreateOrConnectWithoutProductVariantInput[]
    createMany?: StockHoldCreateManyProductVariantInputEnvelope
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
  }

  export type ProductCreateNestedOneWithoutProductVariantInput = {
    create?: XOR<ProductCreateWithoutProductVariantInput, ProductUncheckedCreateWithoutProductVariantInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductVariantInput
    connect?: ProductWhereUniqueInput
  }

  export type OrderItemUncheckedCreateNestedManyWithoutProductVariantInput = {
    create?: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput> | OrderItemCreateWithoutProductVariantInput[] | OrderItemUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductVariantInput | OrderItemCreateOrConnectWithoutProductVariantInput[]
    createMany?: OrderItemCreateManyProductVariantInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type StockHoldUncheckedCreateNestedManyWithoutProductVariantInput = {
    create?: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput> | StockHoldCreateWithoutProductVariantInput[] | StockHoldUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutProductVariantInput | StockHoldCreateOrConnectWithoutProductVariantInput[]
    createMany?: StockHoldCreateManyProductVariantInputEnvelope
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
  }

  export type OrderItemUpdateManyWithoutProductVariantNestedInput = {
    create?: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput> | OrderItemCreateWithoutProductVariantInput[] | OrderItemUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductVariantInput | OrderItemCreateOrConnectWithoutProductVariantInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutProductVariantInput | OrderItemUpsertWithWhereUniqueWithoutProductVariantInput[]
    createMany?: OrderItemCreateManyProductVariantInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutProductVariantInput | OrderItemUpdateWithWhereUniqueWithoutProductVariantInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutProductVariantInput | OrderItemUpdateManyWithWhereWithoutProductVariantInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type StockHoldUpdateManyWithoutProductVariantNestedInput = {
    create?: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput> | StockHoldCreateWithoutProductVariantInput[] | StockHoldUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutProductVariantInput | StockHoldCreateOrConnectWithoutProductVariantInput[]
    upsert?: StockHoldUpsertWithWhereUniqueWithoutProductVariantInput | StockHoldUpsertWithWhereUniqueWithoutProductVariantInput[]
    createMany?: StockHoldCreateManyProductVariantInputEnvelope
    set?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    disconnect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    delete?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    update?: StockHoldUpdateWithWhereUniqueWithoutProductVariantInput | StockHoldUpdateWithWhereUniqueWithoutProductVariantInput[]
    updateMany?: StockHoldUpdateManyWithWhereWithoutProductVariantInput | StockHoldUpdateManyWithWhereWithoutProductVariantInput[]
    deleteMany?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
  }

  export type ProductUpdateOneRequiredWithoutProductVariantNestedInput = {
    create?: XOR<ProductCreateWithoutProductVariantInput, ProductUncheckedCreateWithoutProductVariantInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductVariantInput
    upsert?: ProductUpsertWithoutProductVariantInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutProductVariantInput, ProductUpdateWithoutProductVariantInput>, ProductUncheckedUpdateWithoutProductVariantInput>
  }

  export type OrderItemUncheckedUpdateManyWithoutProductVariantNestedInput = {
    create?: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput> | OrderItemCreateWithoutProductVariantInput[] | OrderItemUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutProductVariantInput | OrderItemCreateOrConnectWithoutProductVariantInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutProductVariantInput | OrderItemUpsertWithWhereUniqueWithoutProductVariantInput[]
    createMany?: OrderItemCreateManyProductVariantInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutProductVariantInput | OrderItemUpdateWithWhereUniqueWithoutProductVariantInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutProductVariantInput | OrderItemUpdateManyWithWhereWithoutProductVariantInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type StockHoldUncheckedUpdateManyWithoutProductVariantNestedInput = {
    create?: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput> | StockHoldCreateWithoutProductVariantInput[] | StockHoldUncheckedCreateWithoutProductVariantInput[]
    connectOrCreate?: StockHoldCreateOrConnectWithoutProductVariantInput | StockHoldCreateOrConnectWithoutProductVariantInput[]
    upsert?: StockHoldUpsertWithWhereUniqueWithoutProductVariantInput | StockHoldUpsertWithWhereUniqueWithoutProductVariantInput[]
    createMany?: StockHoldCreateManyProductVariantInputEnvelope
    set?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    disconnect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    delete?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    connect?: StockHoldWhereUniqueInput | StockHoldWhereUniqueInput[]
    update?: StockHoldUpdateWithWhereUniqueWithoutProductVariantInput | StockHoldUpdateWithWhereUniqueWithoutProductVariantInput[]
    updateMany?: StockHoldUpdateManyWithWhereWithoutProductVariantInput | StockHoldUpdateManyWithWhereWithoutProductVariantInput[]
    deleteMany?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
  }

  export type OrderCreateNestedOneWithoutStockHoldInput = {
    create?: XOR<OrderCreateWithoutStockHoldInput, OrderUncheckedCreateWithoutStockHoldInput>
    connectOrCreate?: OrderCreateOrConnectWithoutStockHoldInput
    connect?: OrderWhereUniqueInput
  }

  export type ProductVariantCreateNestedOneWithoutStockHoldInput = {
    create?: XOR<ProductVariantCreateWithoutStockHoldInput, ProductVariantUncheckedCreateWithoutStockHoldInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutStockHoldInput
    connect?: ProductVariantWhereUniqueInput
  }

  export type OrderUpdateOneRequiredWithoutStockHoldNestedInput = {
    create?: XOR<OrderCreateWithoutStockHoldInput, OrderUncheckedCreateWithoutStockHoldInput>
    connectOrCreate?: OrderCreateOrConnectWithoutStockHoldInput
    upsert?: OrderUpsertWithoutStockHoldInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutStockHoldInput, OrderUpdateWithoutStockHoldInput>, OrderUncheckedUpdateWithoutStockHoldInput>
  }

  export type ProductVariantUpdateOneRequiredWithoutStockHoldNestedInput = {
    create?: XOR<ProductVariantCreateWithoutStockHoldInput, ProductVariantUncheckedCreateWithoutStockHoldInput>
    connectOrCreate?: ProductVariantCreateOrConnectWithoutStockHoldInput
    upsert?: ProductVariantUpsertWithoutStockHoldInput
    connect?: ProductVariantWhereUniqueInput
    update?: XOR<XOR<ProductVariantUpdateToOneWithWhereWithoutStockHoldInput, ProductVariantUpdateWithoutStockHoldInput>, ProductVariantUncheckedUpdateWithoutStockHoldInput>
  }

  export type OrderCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type OrderUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type OrderUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type OrderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type OrderCreateNestedOneWithoutWebhookLogInput = {
    create?: XOR<OrderCreateWithoutWebhookLogInput, OrderUncheckedCreateWithoutWebhookLogInput>
    connectOrCreate?: OrderCreateOrConnectWithoutWebhookLogInput
    connect?: OrderWhereUniqueInput
  }

  export type OrderUpdateOneWithoutWebhookLogNestedInput = {
    create?: XOR<OrderCreateWithoutWebhookLogInput, OrderUncheckedCreateWithoutWebhookLogInput>
    connectOrCreate?: OrderCreateOrConnectWithoutWebhookLogInput
    upsert?: OrderUpsertWithoutWebhookLogInput
    disconnect?: OrderWhereInput | boolean
    delete?: OrderWhereInput | boolean
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutWebhookLogInput, OrderUpdateWithoutWebhookLogInput>, OrderUncheckedUpdateWithoutWebhookLogInput>
  }

  export type ProductCreateNestedOneWithoutProductArchiveInput = {
    create?: XOR<ProductCreateWithoutProductArchiveInput, ProductUncheckedCreateWithoutProductArchiveInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductArchiveInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutProductArchiveNestedInput = {
    create?: XOR<ProductCreateWithoutProductArchiveInput, ProductUncheckedCreateWithoutProductArchiveInput>
    connectOrCreate?: ProductCreateOrConnectWithoutProductArchiveInput
    upsert?: ProductUpsertWithoutProductArchiveInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutProductArchiveInput, ProductUpdateWithoutProductArchiveInput>, ProductUncheckedUpdateWithoutProductArchiveInput>
  }

  export type PosPasskeyCreatetransportsInput = {
    set: string[]
  }

  export type BytesFieldUpdateOperationsInput = {
    set?: Uint8Array
  }

  export type PosPasskeyUpdatetransportsInput = {
    set?: string[]
    push?: string | string[]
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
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

  export type NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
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

  export type NestedBytesFilter<$PrismaModel = never> = {
    equals?: Uint8Array | BytesFieldRefInput<$PrismaModel>
    in?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Uint8Array
  }

  export type NestedBytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Uint8Array | BytesFieldRefInput<$PrismaModel>
    in?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Uint8Array[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Uint8Array
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
  }

  export type ProductCreateWithoutDropInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    OrderItem?: OrderItemCreateNestedManyWithoutProductInput
    ProductVariant?: ProductVariantCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutDropInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductInput
    ProductVariant?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutDropInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput>
  }

  export type ProductCreateManyDropInputEnvelope = {
    data: ProductCreateManyDropInput | ProductCreateManyDropInput[]
    skipDuplicates?: boolean
  }

  export type ProductUpsertWithWhereUniqueWithoutDropInput = {
    where: ProductWhereUniqueInput
    update: XOR<ProductUpdateWithoutDropInput, ProductUncheckedUpdateWithoutDropInput>
    create: XOR<ProductCreateWithoutDropInput, ProductUncheckedCreateWithoutDropInput>
  }

  export type ProductUpdateWithWhereUniqueWithoutDropInput = {
    where: ProductWhereUniqueInput
    data: XOR<ProductUpdateWithoutDropInput, ProductUncheckedUpdateWithoutDropInput>
  }

  export type ProductUpdateManyWithWhereWithoutDropInput = {
    where: ProductScalarWhereInput
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyWithoutDropInput>
  }

  export type ProductScalarWhereInput = {
    AND?: ProductScalarWhereInput | ProductScalarWhereInput[]
    OR?: ProductScalarWhereInput[]
    NOT?: ProductScalarWhereInput | ProductScalarWhereInput[]
    id?: StringFilter<"Product"> | string
    name?: StringFilter<"Product"> | string
    description?: StringNullableFilter<"Product"> | string | null
    price?: DecimalFilter<"Product"> | Decimal | DecimalJsLike | number | string
    images?: StringNullableListFilter<"Product">
    slug?: StringFilter<"Product"> | string
    category?: StringNullableFilter<"Product"> | string | null
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    inStock?: BoolFilter<"Product"> | boolean
    isActive?: BoolFilter<"Product"> | boolean
    dropId?: StringNullableFilter<"Product"> | string | null
  }

  export type UserCreateWithoutOrderInput = {
    id?: string
    email: string
    name?: string | null
    phoneNumber?: string | null
    instagramHandle?: string | null
    firebaseUid?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateWithoutOrderInput = {
    id?: string
    email: string
    name?: string | null
    phoneNumber?: string | null
    instagramHandle?: string | null
    firebaseUid?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateOrConnectWithoutOrderInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrderInput, UserUncheckedCreateWithoutOrderInput>
  }

  export type OrderItemCreateWithoutOrderInput = {
    id?: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
    Product: ProductCreateNestedOneWithoutOrderItemInput
    ProductVariant?: ProductVariantCreateNestedOneWithoutOrderItemInput
  }

  export type OrderItemUncheckedCreateWithoutOrderInput = {
    id?: string
    productId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type OrderItemCreateOrConnectWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput>
  }

  export type OrderItemCreateManyOrderInputEnvelope = {
    data: OrderItemCreateManyOrderInput | OrderItemCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type WebhookLogCreateWithoutOrderInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
  }

  export type WebhookLogUncheckedCreateWithoutOrderInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
  }

  export type WebhookLogCreateOrConnectWithoutOrderInput = {
    where: WebhookLogWhereUniqueInput
    create: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput>
  }

  export type WebhookLogCreateManyOrderInputEnvelope = {
    data: WebhookLogCreateManyOrderInput | WebhookLogCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type StockHoldCreateWithoutOrderInput = {
    id?: string
    quantity: number
    expiresAt: Date | string
    createdAt?: Date | string
    ProductVariant: ProductVariantCreateNestedOneWithoutStockHoldInput
  }

  export type StockHoldUncheckedCreateWithoutOrderInput = {
    id?: string
    variantId: string
    quantity: number
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type StockHoldCreateOrConnectWithoutOrderInput = {
    where: StockHoldWhereUniqueInput
    create: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput>
  }

  export type StockHoldCreateManyOrderInputEnvelope = {
    data: StockHoldCreateManyOrderInput | StockHoldCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutOrderInput = {
    update: XOR<UserUpdateWithoutOrderInput, UserUncheckedUpdateWithoutOrderInput>
    create: XOR<UserCreateWithoutOrderInput, UserUncheckedCreateWithoutOrderInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrderInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrderInput, UserUncheckedUpdateWithoutOrderInput>
  }

  export type UserUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    instagramHandle?: NullableStringFieldUpdateOperationsInput | string | null
    firebaseUid?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemUpsertWithWhereUniqueWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutOrderInput, OrderItemUncheckedUpdateWithoutOrderInput>
    create: XOR<OrderItemCreateWithoutOrderInput, OrderItemUncheckedCreateWithoutOrderInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutOrderInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutOrderInput, OrderItemUncheckedUpdateWithoutOrderInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutOrderInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderItemScalarWhereInput = {
    AND?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    OR?: OrderItemScalarWhereInput[]
    NOT?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    id?: StringFilter<"OrderItem"> | string
    orderId?: StringFilter<"OrderItem"> | string
    productId?: StringFilter<"OrderItem"> | string
    variantId?: StringNullableFilter<"OrderItem"> | string | null
    sku?: StringNullableFilter<"OrderItem"> | string | null
    quantity?: IntFilter<"OrderItem"> | number
    price?: DecimalFilter<"OrderItem"> | Decimal | DecimalJsLike | number | string
  }

  export type WebhookLogUpsertWithWhereUniqueWithoutOrderInput = {
    where: WebhookLogWhereUniqueInput
    update: XOR<WebhookLogUpdateWithoutOrderInput, WebhookLogUncheckedUpdateWithoutOrderInput>
    create: XOR<WebhookLogCreateWithoutOrderInput, WebhookLogUncheckedCreateWithoutOrderInput>
  }

  export type WebhookLogUpdateWithWhereUniqueWithoutOrderInput = {
    where: WebhookLogWhereUniqueInput
    data: XOR<WebhookLogUpdateWithoutOrderInput, WebhookLogUncheckedUpdateWithoutOrderInput>
  }

  export type WebhookLogUpdateManyWithWhereWithoutOrderInput = {
    where: WebhookLogScalarWhereInput
    data: XOR<WebhookLogUpdateManyMutationInput, WebhookLogUncheckedUpdateManyWithoutOrderInput>
  }

  export type WebhookLogScalarWhereInput = {
    AND?: WebhookLogScalarWhereInput | WebhookLogScalarWhereInput[]
    OR?: WebhookLogScalarWhereInput[]
    NOT?: WebhookLogScalarWhereInput | WebhookLogScalarWhereInput[]
    id?: StringFilter<"WebhookLog"> | string
    paymentIntentId?: StringFilter<"WebhookLog"> | string
    eventType?: StringFilter<"WebhookLog"> | string
    processedAt?: DateTimeFilter<"WebhookLog"> | Date | string
    orderId?: StringNullableFilter<"WebhookLog"> | string | null
  }

  export type StockHoldUpsertWithWhereUniqueWithoutOrderInput = {
    where: StockHoldWhereUniqueInput
    update: XOR<StockHoldUpdateWithoutOrderInput, StockHoldUncheckedUpdateWithoutOrderInput>
    create: XOR<StockHoldCreateWithoutOrderInput, StockHoldUncheckedCreateWithoutOrderInput>
  }

  export type StockHoldUpdateWithWhereUniqueWithoutOrderInput = {
    where: StockHoldWhereUniqueInput
    data: XOR<StockHoldUpdateWithoutOrderInput, StockHoldUncheckedUpdateWithoutOrderInput>
  }

  export type StockHoldUpdateManyWithWhereWithoutOrderInput = {
    where: StockHoldScalarWhereInput
    data: XOR<StockHoldUpdateManyMutationInput, StockHoldUncheckedUpdateManyWithoutOrderInput>
  }

  export type StockHoldScalarWhereInput = {
    AND?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
    OR?: StockHoldScalarWhereInput[]
    NOT?: StockHoldScalarWhereInput | StockHoldScalarWhereInput[]
    id?: StringFilter<"StockHold"> | string
    variantId?: StringFilter<"StockHold"> | string
    quantity?: IntFilter<"StockHold"> | number
    orderId?: StringFilter<"StockHold"> | string
    expiresAt?: DateTimeFilter<"StockHold"> | Date | string
    createdAt?: DateTimeFilter<"StockHold"> | Date | string
  }

  export type OrderCreateWithoutOrderItemInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    User: UserCreateNestedOneWithoutOrderInput
    WebhookLog?: WebhookLogCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutOrderItemInput = {
    id?: string
    orderNumber: string
    userId: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    WebhookLog?: WebhookLogUncheckedCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutOrderItemInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutOrderItemInput, OrderUncheckedCreateWithoutOrderItemInput>
  }

  export type ProductCreateWithoutOrderItemInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    Drop?: DropCreateNestedOneWithoutProductInput
    ProductVariant?: ProductVariantCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutOrderItemInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    dropId?: string | null
    ProductVariant?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutOrderItemInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutOrderItemInput, ProductUncheckedCreateWithoutOrderItemInput>
  }

  export type ProductVariantCreateWithoutOrderItemInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    StockHold?: StockHoldCreateNestedManyWithoutProductVariantInput
    Product: ProductCreateNestedOneWithoutProductVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutOrderItemInput = {
    id?: string
    productId: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutProductVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutOrderItemInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutOrderItemInput, ProductVariantUncheckedCreateWithoutOrderItemInput>
  }

  export type OrderUpsertWithoutOrderItemInput = {
    update: XOR<OrderUpdateWithoutOrderItemInput, OrderUncheckedUpdateWithoutOrderItemInput>
    create: XOR<OrderCreateWithoutOrderItemInput, OrderUncheckedCreateWithoutOrderItemInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutOrderItemInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutOrderItemInput, OrderUncheckedUpdateWithoutOrderItemInput>
  }

  export type OrderUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    User?: UserUpdateOneRequiredWithoutOrderNestedInput
    WebhookLog?: WebhookLogUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    WebhookLog?: WebhookLogUncheckedUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type ProductUpsertWithoutOrderItemInput = {
    update: XOR<ProductUpdateWithoutOrderItemInput, ProductUncheckedUpdateWithoutOrderItemInput>
    create: XOR<ProductCreateWithoutOrderItemInput, ProductUncheckedCreateWithoutOrderItemInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutOrderItemInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutOrderItemInput, ProductUncheckedUpdateWithoutOrderItemInput>
  }

  export type ProductUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    Drop?: DropUpdateOneWithoutProductNestedInput
    ProductVariant?: ProductVariantUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    dropId?: NullableStringFieldUpdateOperationsInput | string | null
    ProductVariant?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductVariantUpsertWithoutOrderItemInput = {
    update: XOR<ProductVariantUpdateWithoutOrderItemInput, ProductVariantUncheckedUpdateWithoutOrderItemInput>
    create: XOR<ProductVariantCreateWithoutOrderItemInput, ProductVariantUncheckedCreateWithoutOrderItemInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutOrderItemInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutOrderItemInput, ProductVariantUncheckedUpdateWithoutOrderItemInput>
  }

  export type ProductVariantUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    StockHold?: StockHoldUpdateManyWithoutProductVariantNestedInput
    Product?: ProductUpdateOneRequiredWithoutProductVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutOrderItemInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    StockHold?: StockHoldUncheckedUpdateManyWithoutProductVariantNestedInput
  }

  export type OrderItemCreateWithoutProductInput = {
    id?: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
    Order: OrderCreateNestedOneWithoutOrderItemInput
    ProductVariant?: ProductVariantCreateNestedOneWithoutOrderItemInput
  }

  export type OrderItemUncheckedCreateWithoutProductInput = {
    id?: string
    orderId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type OrderItemCreateOrConnectWithoutProductInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput>
  }

  export type OrderItemCreateManyProductInputEnvelope = {
    data: OrderItemCreateManyProductInput | OrderItemCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type DropCreateWithoutProductInput = {
    id?: string
    name: string
    description?: string | null
    startDate: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    password?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DropUncheckedCreateWithoutProductInput = {
    id?: string
    name: string
    description?: string | null
    startDate: Date | string
    endDate?: Date | string | null
    isActive?: boolean
    password?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DropCreateOrConnectWithoutProductInput = {
    where: DropWhereUniqueInput
    create: XOR<DropCreateWithoutProductInput, DropUncheckedCreateWithoutProductInput>
  }

  export type ProductVariantCreateWithoutProductInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemCreateNestedManyWithoutProductVariantInput
    StockHold?: StockHoldCreateNestedManyWithoutProductVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutProductInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductVariantInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutProductVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput>
  }

  export type ProductVariantCreateManyProductInputEnvelope = {
    data: ProductVariantCreateManyProductInput | ProductVariantCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductArchiveCreateWithoutProductInput = {
    id?: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
  }

  export type ProductArchiveUncheckedCreateWithoutProductInput = {
    id?: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
  }

  export type ProductArchiveCreateOrConnectWithoutProductInput = {
    where: ProductArchiveWhereUniqueInput
    create: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput>
  }

  export type ProductArchiveCreateManyProductInputEnvelope = {
    data: ProductArchiveCreateManyProductInput | ProductArchiveCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type OrderItemUpsertWithWhereUniqueWithoutProductInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutProductInput, OrderItemUncheckedUpdateWithoutProductInput>
    create: XOR<OrderItemCreateWithoutProductInput, OrderItemUncheckedCreateWithoutProductInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutProductInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutProductInput, OrderItemUncheckedUpdateWithoutProductInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutProductInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutProductInput>
  }

  export type DropUpsertWithoutProductInput = {
    update: XOR<DropUpdateWithoutProductInput, DropUncheckedUpdateWithoutProductInput>
    create: XOR<DropCreateWithoutProductInput, DropUncheckedCreateWithoutProductInput>
    where?: DropWhereInput
  }

  export type DropUpdateToOneWithWhereWithoutProductInput = {
    where?: DropWhereInput
    data: XOR<DropUpdateWithoutProductInput, DropUncheckedUpdateWithoutProductInput>
  }

  export type DropUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DropUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    password?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductVariantUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    update: XOR<ProductVariantUpdateWithoutProductInput, ProductVariantUncheckedUpdateWithoutProductInput>
    create: XOR<ProductVariantCreateWithoutProductInput, ProductVariantUncheckedCreateWithoutProductInput>
  }

  export type ProductVariantUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductVariantWhereUniqueInput
    data: XOR<ProductVariantUpdateWithoutProductInput, ProductVariantUncheckedUpdateWithoutProductInput>
  }

  export type ProductVariantUpdateManyWithWhereWithoutProductInput = {
    where: ProductVariantScalarWhereInput
    data: XOR<ProductVariantUpdateManyMutationInput, ProductVariantUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductVariantScalarWhereInput = {
    AND?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
    OR?: ProductVariantScalarWhereInput[]
    NOT?: ProductVariantScalarWhereInput | ProductVariantScalarWhereInput[]
    id?: StringFilter<"ProductVariant"> | string
    productId?: StringFilter<"ProductVariant"> | string
    size?: StringFilter<"ProductVariant"> | string
    color?: StringNullableFilter<"ProductVariant"> | string | null
    sku?: StringFilter<"ProductVariant"> | string
    stock?: IntFilter<"ProductVariant"> | number
  }

  export type ProductArchiveUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductArchiveWhereUniqueInput
    update: XOR<ProductArchiveUpdateWithoutProductInput, ProductArchiveUncheckedUpdateWithoutProductInput>
    create: XOR<ProductArchiveCreateWithoutProductInput, ProductArchiveUncheckedCreateWithoutProductInput>
  }

  export type ProductArchiveUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductArchiveWhereUniqueInput
    data: XOR<ProductArchiveUpdateWithoutProductInput, ProductArchiveUncheckedUpdateWithoutProductInput>
  }

  export type ProductArchiveUpdateManyWithWhereWithoutProductInput = {
    where: ProductArchiveScalarWhereInput
    data: XOR<ProductArchiveUpdateManyMutationInput, ProductArchiveUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductArchiveScalarWhereInput = {
    AND?: ProductArchiveScalarWhereInput | ProductArchiveScalarWhereInput[]
    OR?: ProductArchiveScalarWhereInput[]
    NOT?: ProductArchiveScalarWhereInput | ProductArchiveScalarWhereInput[]
    id?: StringFilter<"ProductArchive"> | string
    productId?: StringFilter<"ProductArchive"> | string
    scope?: StringFilter<"ProductArchive"> | string
    snapshot?: JsonFilter<"ProductArchive">
    archivedAt?: DateTimeFilter<"ProductArchive"> | Date | string
    archivedBy?: StringNullableFilter<"ProductArchive"> | string | null
    restoredAt?: DateTimeNullableFilter<"ProductArchive"> | Date | string | null
    restoredBy?: StringNullableFilter<"ProductArchive"> | string | null
  }

  export type OrderItemCreateWithoutProductVariantInput = {
    id?: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
    Order: OrderCreateNestedOneWithoutOrderItemInput
    Product: ProductCreateNestedOneWithoutOrderItemInput
  }

  export type OrderItemUncheckedCreateWithoutProductVariantInput = {
    id?: string
    orderId: string
    productId: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type OrderItemCreateOrConnectWithoutProductVariantInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput>
  }

  export type OrderItemCreateManyProductVariantInputEnvelope = {
    data: OrderItemCreateManyProductVariantInput | OrderItemCreateManyProductVariantInput[]
    skipDuplicates?: boolean
  }

  export type StockHoldCreateWithoutProductVariantInput = {
    id?: string
    quantity: number
    expiresAt: Date | string
    createdAt?: Date | string
    Order: OrderCreateNestedOneWithoutStockHoldInput
  }

  export type StockHoldUncheckedCreateWithoutProductVariantInput = {
    id?: string
    quantity: number
    orderId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type StockHoldCreateOrConnectWithoutProductVariantInput = {
    where: StockHoldWhereUniqueInput
    create: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput>
  }

  export type StockHoldCreateManyProductVariantInputEnvelope = {
    data: StockHoldCreateManyProductVariantInput | StockHoldCreateManyProductVariantInput[]
    skipDuplicates?: boolean
  }

  export type ProductCreateWithoutProductVariantInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    OrderItem?: OrderItemCreateNestedManyWithoutProductInput
    Drop?: DropCreateNestedOneWithoutProductInput
    ProductArchive?: ProductArchiveCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutProductVariantInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    dropId?: string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductInput
    ProductArchive?: ProductArchiveUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutProductVariantInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutProductVariantInput, ProductUncheckedCreateWithoutProductVariantInput>
  }

  export type OrderItemUpsertWithWhereUniqueWithoutProductVariantInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutProductVariantInput, OrderItemUncheckedUpdateWithoutProductVariantInput>
    create: XOR<OrderItemCreateWithoutProductVariantInput, OrderItemUncheckedCreateWithoutProductVariantInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutProductVariantInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutProductVariantInput, OrderItemUncheckedUpdateWithoutProductVariantInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutProductVariantInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutProductVariantInput>
  }

  export type StockHoldUpsertWithWhereUniqueWithoutProductVariantInput = {
    where: StockHoldWhereUniqueInput
    update: XOR<StockHoldUpdateWithoutProductVariantInput, StockHoldUncheckedUpdateWithoutProductVariantInput>
    create: XOR<StockHoldCreateWithoutProductVariantInput, StockHoldUncheckedCreateWithoutProductVariantInput>
  }

  export type StockHoldUpdateWithWhereUniqueWithoutProductVariantInput = {
    where: StockHoldWhereUniqueInput
    data: XOR<StockHoldUpdateWithoutProductVariantInput, StockHoldUncheckedUpdateWithoutProductVariantInput>
  }

  export type StockHoldUpdateManyWithWhereWithoutProductVariantInput = {
    where: StockHoldScalarWhereInput
    data: XOR<StockHoldUpdateManyMutationInput, StockHoldUncheckedUpdateManyWithoutProductVariantInput>
  }

  export type ProductUpsertWithoutProductVariantInput = {
    update: XOR<ProductUpdateWithoutProductVariantInput, ProductUncheckedUpdateWithoutProductVariantInput>
    create: XOR<ProductCreateWithoutProductVariantInput, ProductUncheckedCreateWithoutProductVariantInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutProductVariantInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutProductVariantInput, ProductUncheckedUpdateWithoutProductVariantInput>
  }

  export type ProductUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    OrderItem?: OrderItemUpdateManyWithoutProductNestedInput
    Drop?: DropUpdateOneWithoutProductNestedInput
    ProductArchive?: ProductArchiveUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    dropId?: NullableStringFieldUpdateOperationsInput | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUncheckedUpdateManyWithoutProductNestedInput
  }

  export type OrderCreateWithoutStockHoldInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    User: UserCreateNestedOneWithoutOrderInput
    OrderItem?: OrderItemCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutStockHoldInput = {
    id?: string
    orderNumber: string
    userId: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutStockHoldInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutStockHoldInput, OrderUncheckedCreateWithoutStockHoldInput>
  }

  export type ProductVariantCreateWithoutStockHoldInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemCreateNestedManyWithoutProductVariantInput
    Product: ProductCreateNestedOneWithoutProductVariantInput
  }

  export type ProductVariantUncheckedCreateWithoutStockHoldInput = {
    id?: string
    productId: string
    size: string
    color?: string | null
    sku: string
    stock?: number
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductVariantInput
  }

  export type ProductVariantCreateOrConnectWithoutStockHoldInput = {
    where: ProductVariantWhereUniqueInput
    create: XOR<ProductVariantCreateWithoutStockHoldInput, ProductVariantUncheckedCreateWithoutStockHoldInput>
  }

  export type OrderUpsertWithoutStockHoldInput = {
    update: XOR<OrderUpdateWithoutStockHoldInput, OrderUncheckedUpdateWithoutStockHoldInput>
    create: XOR<OrderCreateWithoutStockHoldInput, OrderUncheckedCreateWithoutStockHoldInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutStockHoldInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutStockHoldInput, OrderUncheckedUpdateWithoutStockHoldInput>
  }

  export type OrderUpdateWithoutStockHoldInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    User?: UserUpdateOneRequiredWithoutOrderNestedInput
    OrderItem?: OrderItemUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutStockHoldInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type ProductVariantUpsertWithoutStockHoldInput = {
    update: XOR<ProductVariantUpdateWithoutStockHoldInput, ProductVariantUncheckedUpdateWithoutStockHoldInput>
    create: XOR<ProductVariantCreateWithoutStockHoldInput, ProductVariantUncheckedCreateWithoutStockHoldInput>
    where?: ProductVariantWhereInput
  }

  export type ProductVariantUpdateToOneWithWhereWithoutStockHoldInput = {
    where?: ProductVariantWhereInput
    data: XOR<ProductVariantUpdateWithoutStockHoldInput, ProductVariantUncheckedUpdateWithoutStockHoldInput>
  }

  export type ProductVariantUpdateWithoutStockHoldInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUpdateManyWithoutProductVariantNestedInput
    Product?: ProductUpdateOneRequiredWithoutProductVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutStockHoldInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductVariantNestedInput
  }

  export type OrderCreateWithoutUserInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    OrderItem?: OrderItemCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutUserInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    WebhookLog?: WebhookLogUncheckedCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutUserInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderCreateManyUserInputEnvelope = {
    data: OrderCreateManyUserInput | OrderCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OrderUpsertWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    update: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderUpdateWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    data: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
  }

  export type OrderUpdateManyWithWhereWithoutUserInput = {
    where: OrderScalarWhereInput
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyWithoutUserInput>
  }

  export type OrderScalarWhereInput = {
    AND?: OrderScalarWhereInput | OrderScalarWhereInput[]
    OR?: OrderScalarWhereInput[]
    NOT?: OrderScalarWhereInput | OrderScalarWhereInput[]
    id?: StringFilter<"Order"> | string
    orderNumber?: StringFilter<"Order"> | string
    userId?: StringFilter<"Order"> | string
    status?: EnumOrderStatusFilter<"Order"> | $Enums.OrderStatus
    total?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    campaignDiscount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    campaignName?: StringNullableFilter<"Order"> | string | null
    platformFeeAmount?: DecimalNullableFilter<"Order"> | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: StringNullableFilter<"Order"> | string | null
    stripePaymentIntentId?: StringNullableFilter<"Order"> | string | null
    shippingFirstName?: StringNullableFilter<"Order"> | string | null
    shippingLastName?: StringNullableFilter<"Order"> | string | null
    shippingEmail?: StringNullableFilter<"Order"> | string | null
    shippingPhone?: StringNullableFilter<"Order"> | string | null
    shippingAddress?: StringNullableFilter<"Order"> | string | null
    shippingCity?: StringNullableFilter<"Order"> | string | null
    shippingState?: StringNullableFilter<"Order"> | string | null
    shippingZipCode?: StringNullableFilter<"Order"> | string | null
    shippingCountry?: StringNullableFilter<"Order"> | string | null
    deliveryMethod?: StringNullableFilter<"Order"> | string | null
    pickupLocationId?: StringNullableFilter<"Order"> | string | null
    pickupLocationName?: StringNullableFilter<"Order"> | string | null
    shippingApartment?: StringNullableFilter<"Order"> | string | null
    channel?: StringFilter<"Order"> | string
    paymentMethod?: StringNullableFilter<"Order"> | string | null
    stripeTransferId?: StringNullableFilter<"Order"> | string | null
    refundedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    stripeRefundId?: StringNullableFilter<"Order"> | string | null
    stripeCheckoutSessionId?: StringNullableFilter<"Order"> | string | null
    posSoldBy?: StringNullableFilter<"Order"> | string | null
    posReaderId?: StringNullableFilter<"Order"> | string | null
    posReaderPaymentIntentId?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    archivedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
  }

  export type OrderCreateWithoutWebhookLogInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    User: UserCreateNestedOneWithoutOrderInput
    OrderItem?: OrderItemCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutWebhookLogInput = {
    id?: string
    orderNumber: string
    userId: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutOrderInput
    StockHold?: StockHoldUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutWebhookLogInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutWebhookLogInput, OrderUncheckedCreateWithoutWebhookLogInput>
  }

  export type OrderUpsertWithoutWebhookLogInput = {
    update: XOR<OrderUpdateWithoutWebhookLogInput, OrderUncheckedUpdateWithoutWebhookLogInput>
    create: XOR<OrderCreateWithoutWebhookLogInput, OrderUncheckedCreateWithoutWebhookLogInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutWebhookLogInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutWebhookLogInput, OrderUncheckedUpdateWithoutWebhookLogInput>
  }

  export type OrderUpdateWithoutWebhookLogInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    User?: UserUpdateOneRequiredWithoutOrderNestedInput
    OrderItem?: OrderItemUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutWebhookLogInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type ProductCreateWithoutProductArchiveInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    OrderItem?: OrderItemCreateNestedManyWithoutProductInput
    Drop?: DropCreateNestedOneWithoutProductInput
    ProductVariant?: ProductVariantCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutProductArchiveInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
    dropId?: string | null
    OrderItem?: OrderItemUncheckedCreateNestedManyWithoutProductInput
    ProductVariant?: ProductVariantUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutProductArchiveInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutProductArchiveInput, ProductUncheckedCreateWithoutProductArchiveInput>
  }

  export type ProductUpsertWithoutProductArchiveInput = {
    update: XOR<ProductUpdateWithoutProductArchiveInput, ProductUncheckedUpdateWithoutProductArchiveInput>
    create: XOR<ProductCreateWithoutProductArchiveInput, ProductUncheckedCreateWithoutProductArchiveInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutProductArchiveInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutProductArchiveInput, ProductUncheckedUpdateWithoutProductArchiveInput>
  }

  export type ProductUpdateWithoutProductArchiveInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    OrderItem?: OrderItemUpdateManyWithoutProductNestedInput
    Drop?: DropUpdateOneWithoutProductNestedInput
    ProductVariant?: ProductVariantUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutProductArchiveInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    dropId?: NullableStringFieldUpdateOperationsInput | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductNestedInput
    ProductVariant?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyDropInput = {
    id?: string
    name: string
    description?: string | null
    price: Decimal | DecimalJsLike | number | string
    images?: ProductCreateimagesInput | string[]
    slug: string
    category?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    inStock?: boolean
    isActive?: boolean
  }

  export type ProductUpdateWithoutDropInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    OrderItem?: OrderItemUpdateManyWithoutProductNestedInput
    ProductVariant?: ProductVariantUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutDropInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductNestedInput
    ProductVariant?: ProductVariantUncheckedUpdateManyWithoutProductNestedInput
    ProductArchive?: ProductArchiveUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateManyWithoutDropInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    images?: ProductUpdateimagesInput | string[]
    slug?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inStock?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type OrderItemCreateManyOrderInput = {
    id?: string
    productId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type WebhookLogCreateManyOrderInput = {
    id?: string
    paymentIntentId: string
    eventType: string
    processedAt?: Date | string
  }

  export type StockHoldCreateManyOrderInput = {
    id?: string
    variantId: string
    quantity: number
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OrderItemUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Product?: ProductUpdateOneRequiredWithoutOrderItemNestedInput
    ProductVariant?: ProductVariantUpdateOneWithoutOrderItemNestedInput
  }

  export type OrderItemUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type WebhookLogUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookLogUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookLogUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentIntentId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockHoldUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ProductVariant?: ProductVariantUpdateOneRequiredWithoutStockHoldNestedInput
  }

  export type StockHoldUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockHoldUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    variantId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateManyProductInput = {
    id?: string
    orderId: string
    variantId?: string | null
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type ProductVariantCreateManyProductInput = {
    id?: string
    size: string
    color?: string | null
    sku: string
    stock?: number
  }

  export type ProductArchiveCreateManyProductInput = {
    id?: string
    scope: string
    snapshot: JsonNullValueInput | InputJsonValue
    archivedAt?: Date | string
    archivedBy?: string | null
    restoredAt?: Date | string | null
    restoredBy?: string | null
  }

  export type OrderItemUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Order?: OrderUpdateOneRequiredWithoutOrderItemNestedInput
    ProductVariant?: ProductVariantUpdateOneWithoutOrderItemNestedInput
  }

  export type OrderItemUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    variantId?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductVariantUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUpdateManyWithoutProductVariantNestedInput
    StockHold?: StockHoldUpdateManyWithoutProductVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
    OrderItem?: OrderItemUncheckedUpdateManyWithoutProductVariantNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutProductVariantNestedInput
  }

  export type ProductVariantUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    size?: StringFieldUpdateOperationsInput | string
    color?: NullableStringFieldUpdateOperationsInput | string | null
    sku?: StringFieldUpdateOperationsInput | string
    stock?: IntFieldUpdateOperationsInput | number
  }

  export type ProductArchiveUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductArchiveUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductArchiveUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    scope?: StringFieldUpdateOperationsInput | string
    snapshot?: JsonNullValueInput | InputJsonValue
    archivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedBy?: NullableStringFieldUpdateOperationsInput | string | null
    restoredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    restoredBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OrderItemCreateManyProductVariantInput = {
    id?: string
    orderId: string
    productId: string
    sku?: string | null
    quantity: number
    price: Decimal | DecimalJsLike | number | string
  }

  export type StockHoldCreateManyProductVariantInput = {
    id?: string
    quantity: number
    orderId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OrderItemUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Order?: OrderUpdateOneRequiredWithoutOrderItemNestedInput
    Product?: ProductUpdateOneRequiredWithoutOrderItemNestedInput
  }

  export type OrderItemUncheckedUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type OrderItemUncheckedUpdateManyWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: IntFieldUpdateOperationsInput | number
    price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type StockHoldUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    Order?: OrderUpdateOneRequiredWithoutStockHoldNestedInput
  }

  export type StockHoldUncheckedUpdateWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    orderId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StockHoldUncheckedUpdateManyWithoutProductVariantInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    orderId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateManyUserInput = {
    id?: string
    orderNumber: string
    status?: $Enums.OrderStatus
    total: Decimal | DecimalJsLike | number | string
    campaignDiscount?: Decimal | DecimalJsLike | number | string | null
    campaignName?: string | null
    platformFeeAmount?: Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: string | null
    stripePaymentIntentId?: string | null
    shippingFirstName?: string | null
    shippingLastName?: string | null
    shippingEmail?: string | null
    shippingPhone?: string | null
    shippingAddress?: string | null
    shippingCity?: string | null
    shippingState?: string | null
    shippingZipCode?: string | null
    shippingCountry?: string | null
    deliveryMethod?: string | null
    pickupLocationId?: string | null
    pickupLocationName?: string | null
    shippingApartment?: string | null
    channel?: string
    paymentMethod?: string | null
    stripeTransferId?: string | null
    refundedAt?: Date | string | null
    stripeRefundId?: string | null
    stripeCheckoutSessionId?: string | null
    posSoldBy?: string | null
    posReaderId?: string | null
    posReaderPaymentIntentId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    archivedAt?: Date | string | null
  }

  export type OrderUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    OrderItem?: OrderItemUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    OrderItem?: OrderItemUncheckedUpdateManyWithoutOrderNestedInput
    WebhookLog?: WebhookLogUncheckedUpdateManyWithoutOrderNestedInput
    StockHold?: StockHoldUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    campaignDiscount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    campaignName?: NullableStringFieldUpdateOperationsInput | string | null
    platformFeeAmount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    connectedAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    stripePaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    shippingFirstName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingLastName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingEmail?: NullableStringFieldUpdateOperationsInput | string | null
    shippingPhone?: NullableStringFieldUpdateOperationsInput | string | null
    shippingAddress?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCity?: NullableStringFieldUpdateOperationsInput | string | null
    shippingState?: NullableStringFieldUpdateOperationsInput | string | null
    shippingZipCode?: NullableStringFieldUpdateOperationsInput | string | null
    shippingCountry?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryMethod?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationId?: NullableStringFieldUpdateOperationsInput | string | null
    pickupLocationName?: NullableStringFieldUpdateOperationsInput | string | null
    shippingApartment?: NullableStringFieldUpdateOperationsInput | string | null
    channel?: StringFieldUpdateOperationsInput | string
    paymentMethod?: NullableStringFieldUpdateOperationsInput | string | null
    stripeTransferId?: NullableStringFieldUpdateOperationsInput | string | null
    refundedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    stripeRefundId?: NullableStringFieldUpdateOperationsInput | string | null
    stripeCheckoutSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    posSoldBy?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderId?: NullableStringFieldUpdateOperationsInput | string | null
    posReaderPaymentIntentId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    archivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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