import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {


  title: string = "Meus Estudos de Angular!"

  

  constructor() { }

  ngOnInit(): void {


  }

}
