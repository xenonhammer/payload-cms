import * as migration_20251029_130812 from './20251029_130812'
import * as migration_20251105_120453 from './20251105_120453'
import * as migration_20251105_135308 from './20251105_135308'
import * as migration_20251121_095343 from './20251121_095343'

export const migrations = [
  {
    up: migration_20251029_130812.up,
    down: migration_20251029_130812.down,
    name: '20251029_130812',
    description:
      'Инициализация схемы БД - создание всех базовых коллекций и таблиц (pages, posts, media, categories, users)',
  },
  {
    up: migration_20251105_120453.up,
    down: migration_20251105_120453.down,
    name: '20251105_120453',
    description:
      'Добавление мультитенатности - создание коллекции tenants, добавление tenant_id к pages и posts, настройка ролей пользователей для тенантов',
  },
  {
    up: migration_20251105_135308.up,
    down: migration_20251105_135308.down,
    name: '20251105_135308',
    description:
      'Добавление header_id в таблицу связей заблокированных документов - позволяет использовать коллекцию header в системе блокировки документов',
  },
  {
    up: migration_20251121_095343.up,
    down: migration_20251121_095343.down,
    name: '20251121_095343',
    description:
      'Добавление footer_id в таблицу связей заблокированных документов и поддержка тенантов для header/footer - исправляет ошибку отсутствия колонки footer_id, добавляет tenant_id и title для header и footer',
  },
]
