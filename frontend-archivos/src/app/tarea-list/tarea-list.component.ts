import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TareaService } from "../tarea.service";
import { Tarea } from "../tarea.model";

@Component({
  selector: "app-tarea-list",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./tarea-list.component.html",
})
export class TareaListComponent implements OnInit {
  tareas: Tarea[] = [];

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.tareaService.getTareas().subscribe({
      next: (data) => {
        this.tareas = data;
      },
      error: (err) => console.error("Error al obtener tareas", err),
    });
  }
}
