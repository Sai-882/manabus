import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Busseats } from '../busseats';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-seat',
  templateUrl: './seat.component.html',
  styleUrls: ['./seat.component.css']
})
export class SeatComponent implements OnInit {
  bus:Busseats;
  constructor(private userserv:UserserviceService,private route:Router) { 
    this.bus=new Busseats();
  }

  ngOnInit(): void {
  }

  addseats(){
    console.log(this.bus.email);
    
    this.userserv.saveseat(this.bus).subscribe(result=>{
      console.log(result);
    });
    alert("booked");
    this.route.navigate(['/Recentbookings'])
  }

}
