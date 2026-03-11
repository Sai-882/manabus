import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

document:any;
  constructor(@Inject (DOCUMENT) document:Document,private router:Router) { 
    this.document=document;
  }

  ngOnInit(): void {
  }

  submituser(){
    if(this.document.getElementById("emailid").value=="Manabus@gmail.com" && this.document.getElementById("password").value=="manabus"){
      alert("Login Success");
      this.router.navigate(['/manabus']);
    }else{
      alert("Login Failed")
    }
  }
  

}

