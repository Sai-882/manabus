import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { BodyComponent } from './body/body.component';
import { BuslistComponent } from './buslist/buslist.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { NeedhelpComponent } from './needhelp/needhelp.component';
import { RecentComponent } from './recent/recent.component';
import { SeatComponent } from './seat/seat.component';
import { SignupComponent } from './signup/signup.component';

const routes: Routes = [
  {path:"",component:BodyComponent},
  {path:"sign",component:SignupComponent},
  {path:"manabus",component:HomeComponent},
  {path:"login",component:LoginComponent},
  {path:"buslist",component:BuslistComponent},
  {path:"Help",component:NeedhelpComponent},
  {path:"Bookseats",component:SeatComponent},
  {path:"Recentbookings",component:RecentComponent},
  {path:"about",component:AboutComponent}
 

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
