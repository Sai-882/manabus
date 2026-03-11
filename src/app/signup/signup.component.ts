import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Users } from '../users';
import { UserserviceService } from '../userservice.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  user:Users;
  constructor(private userserv:UserserviceService,private router:Router) { 
    this.user=new Users();
  }

  ngOnInit(): void {
  }

  addusers(){

    console.log("user in ts",this.user);
    this.userserv.saveuser(this.user).subscribe(result=>{
      console.log(result);
      alert("Sign up success")
      this.router.navigate(['/login']);
    });
  }

}
