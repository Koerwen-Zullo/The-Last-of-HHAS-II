from sqlalchemy import inspect
from .app.schema import database
inspector = inspect(database.engine)
for table in inspector.get_table_names():
    for fk in inspector.get_foreign_keys(table):
        if fk['referred_table'] == 'user':
            print(f"{table}.{fk['constrained_columns']} → user.{fk['referred_columns']}")
