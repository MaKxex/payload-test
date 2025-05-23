import * as migration_20250519_165100 from './20250519_165100';
import * as migration_20250521_214238 from './20250521_214238';
import * as migration_20250522_193149 from './20250522_193149';
import * as migration_20250523_233457 from './20250523_233457';

export const migrations = [
  {
    up: migration_20250519_165100.up,
    down: migration_20250519_165100.down,
    name: '20250519_165100',
  },
  {
    up: migration_20250521_214238.up,
    down: migration_20250521_214238.down,
    name: '20250521_214238',
  },
  {
    up: migration_20250522_193149.up,
    down: migration_20250522_193149.down,
    name: '20250522_193149',
  },
  {
    up: migration_20250523_233457.up,
    down: migration_20250523_233457.down,
    name: '20250523_233457'
  },
];
