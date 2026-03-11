import { Component, OnInit } from '@angular/core';
import { Helpp } from '../helpp';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-needhelp',
  templateUrl: './needhelp.component.html',
  styleUrls: ['./needhelp.component.css']
})
export class NeedhelpComponent implements OnInit {
  xhelp:Helpp;
  constructor(private userserv:UserserviceService) {
    this.xhelp=new Helpp();
   }

  ngOnInit(): void {
  }

  helpwork(){
    console.log('help');
    this.userserv.helppkaro(this.xhelp).subscribe(result =>{
     

    });

}

}
