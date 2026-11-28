# taskflow_backend/urls.py  (urls del PROYECTO)
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    # Todas las rutas de la app "tareas" cuelgan de /api/
    # => tareas/urls.py define 'tareas/'  =>  /api/tareas/
    path('api/', include('tareas.urls')),
]
