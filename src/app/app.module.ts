import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { BodyComponent } from './body/body.component';
import { SignupComponent } from './signup/signup.component';
import { FormsModule } from '@angular/forms';
import{  HttpClientModule}from'@angular/common/http';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { BuslistComponent } from './buslist/buslist.component';
import { NeedhelpComponent } from './needhelp/needhelp.component';
import { SeatComponent } from './seat/seat.component';
import { RecentComponent } from './recent/recent.component';
import { AboutComponent } from './about/about.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    BodyComponent,
    SignupComponent,
    LoginComponent,
    HomeComponent,
    BuslistComponent,
    NeedhelpComponent,
    SeatComponent,
    RecentComponent,
    AboutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,FormsModule,HttpClientModule
  ],
  providers: [NavbarComponent],
  bootstrap: [AppComponent]
})
export class AppModule { }
