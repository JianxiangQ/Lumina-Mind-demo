declare module "sql.js" {
  export interface QueryResults {
    columns: string[];
    values: any[][];
  }

  export interface Database {
    run(sql: string, params?: any[]): void;
    exec(sql: string): QueryResults[];
    export(): Uint8Array;
    close(): void;
  }

  export interface SqlJsStatic {
    Database: new (data?: Uint8Array) => Database;
  }

  export default function initSqlJs(): Promise<SqlJsStatic>;
}
