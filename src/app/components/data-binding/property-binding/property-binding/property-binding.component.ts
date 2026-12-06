import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-property-binding',
  templateUrl: './property-binding.component.html',
  styleUrls: ['./property-binding.component.css']
})
export class PropertyBindingComponent implements OnInit {

  class: string = "text-center text-info bg-light rounded"
  desabilitado: boolean = true

  constructor() { }

  ngOnInit(): void {

    
  }

}
