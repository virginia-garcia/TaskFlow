# Migración inicial de la app "tareas".
# Es la que genera `python manage.py makemigrations tareas` con el modelo
# ya corregido (class Tarea, max_length=100). Crea la tabla tareas_tarea.
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name='Tarea',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('titulo', models.CharField(max_length=100)),
                ('descripcion', models.TextField(blank=True)),
                ('completada', models.BooleanField(default=False)),
                ('fecha_creacion', models.DateField(auto_now_add=True)),
            ],
        ),
    ]
