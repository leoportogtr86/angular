import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-ng-switch',
  templateUrl: './ng-switch.component.html',
  styleUrls: ['./ng-switch.component.css']
})
export class NgSwitchComponent implements OnInit {

  x: number = 1

  constructor() { }

  ngOnInit(): void {
  }


  mais(): void{

    this.x++
  }


  menos(): void{

    this.x--
  }

}
