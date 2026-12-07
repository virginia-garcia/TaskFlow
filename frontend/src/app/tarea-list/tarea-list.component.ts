// tarea-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareaService } from '../tarea.service';
import { Tarea } from '../tarea.model';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-list.component.html',
  styleUrl: './tarea-list.component.css',
})
export class TareaListComponent implements OnInit {
  tareas: Tarea[] = [];
  tarea: Tarea = { titulo: '', descripcion: '', completada: false };
  editandoId: number | null = null;

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas(): void {
    this.tareaService.getTareas().subscribe((data) => {
      this.tareas = data;
    });
  }

  guardar(): void {
    if (this.editandoId === null) {
      this.tareaService.crearTarea(this.tarea).subscribe(() => {
        this.limpiar();
        this.cargarTareas();
      });
    } else {
      this.tareaService
        .editarTarea(this.editandoId, this.tarea)
        .subscribe(() => {
          this.limpiar();
          this.cargarTareas();
        });
    }
  }

  editar(t: Tarea): void {
    this.editandoId = t.id!;
    this.tarea = { ...t };
  }

  cambiarEstado(t: Tarea): void {
    this.tareaService
      .editarTarea(t.id!, { ...t, completada: !t.completada })
      .subscribe(() => {
        this.cargarTareas();
      });
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar la tarea?')) {
      this.tareaService.eliminarTarea(id).subscribe(() => {
        this.cargarTareas();
      });
    }
  }

  limpiar(): void {
    this.tarea = { titulo: '', descripcion: '', completada: false };
    this.editandoId = null;
  }
}
