import { Component, OnInit } from '@angular/core';
import { Busseats } from '../busseats';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-recent',
  templateUrl: './recent.component.html',
  styleUrls: ['./recent.component.css']
})
export class RecentComponent implements OnInit {

  seat:Busseats[]=[];
  constructor(private userserv:UserserviceService) { 
    
  }

  ngOnInit() {

this.userserv.getrecent().subscribe(result=>{
  this.seat=result;
})
  }

}
