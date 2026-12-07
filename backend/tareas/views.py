# tareas/views.py
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from .models import Tarea
from .serializers import TareaSerializer

class TareaListView(APIView):
    def get(self, request):
        tareas = Tarea.objects.all()
        serializer = TareaSerializer(tareas, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = TareaSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,
                            status=status.HTTP_201_CREATED)
        return Response(serializer.errors,
                        status=status.HTTP_400_BAD_REQUEST)
class TareaDetailView(APIView):
    def put(self, request, pk):
        tarea = Tarea.objects.get(pk=pk)
        serializer = TareaSerializer(tarea, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        tarea = Tarea.objects.get(pk=pk)
        tarea.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)