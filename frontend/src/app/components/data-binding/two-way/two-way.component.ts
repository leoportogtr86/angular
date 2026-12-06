import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-two-way',
  templateUrl: './two-way.component.html',
  styleUrls: ['./two-way.component.css']
})
export class TwoWayComponent implements OnInit {

  texto: string = ""

  


  constructor() { }

  ngOnInit(): void {
  }

  

}
