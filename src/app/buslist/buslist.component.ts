import { Component, OnInit } from '@angular/core';
import { Busses } from '../busses';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-buslist',
  templateUrl: './buslist.component.html',
  styleUrls: ['./buslist.component.css']
})
export class BuslistComponent implements OnInit {
bus:Busses[]=[];
  constructor(private userserv:UserserviceService) { }

  ngOnInit() {

    this.userserv.getbuslistinfo().subscribe(result=>{
      this.bus=result;
    })
  }

}
