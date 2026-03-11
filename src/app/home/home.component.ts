import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Busses } from '../busses';
import { NavbarComponent } from '../navbar/navbar.component';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
bus:Busses;
buses:Busses[]=[];

  constructor(private userserv:UserserviceService,private router:Router,private nav:NavbarComponent) { 
     this.bus=new Busses;
  }

  ngOnInit(): void {
   
  }


   Searchbuses(){

    this.userserv.searchbuslist(this.bus).subscribe(result=>{
      this.bus=result;
      console.log(result);

      this.router.navigate(['/buslist']);
    });
  }
}
