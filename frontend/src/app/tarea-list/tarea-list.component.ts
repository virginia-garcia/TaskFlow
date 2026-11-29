import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareaService } from '../tarea.service';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarea-list.component.html',
})
export class TareaListComponent implements OnInit {
  tareas: any[] = [];

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.tareaService.getTareas().subscribe((data) => {
      this.tareas = data;
    });
  }
}
