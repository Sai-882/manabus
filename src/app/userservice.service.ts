import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Busseats } from './busseats';
import { Busses } from './busses';
import { Helpp } from './helpp';
import { Users } from './users';

@Injectable({
  providedIn: 'root'
})
export class UserserviceService {

  private userslisturl:string;
  private getbuslist:string;
  private validuserlist:string;
  private getbusinfolist:string
  private gethelpp:string;
  private seatsurl:string;
  private getrecentbookurl:string;

  constructor(private http:HttpClient) {
    this.userslisturl='http://localhost:2001/saveuserdetails';
    this.getbuslist='http://localhost:2002/getbusdetails';
this.validuserlist='http://localhost:2001/validateusers';
    this.getbusinfolist='http://localhost:2002/getfilterbusinfo';
    this.gethelpp='http://localhost:2003/posthelp';
    this.seatsurl='http://localhost:2004/saveseats';
    this.getrecentbookurl='http://localhost:2004/getrecent';
   }

   saveuser(user:Users){
    console.log(user.username+"-"+user.emailid);
    return this.http.post<Users>(this.userslisturl,user);
  }
//   validuser(user:Users){
//     console.log(user.emailid+"-"+user.password)
//     return this.http.post<Users>(this.validuserlist,user);
 
//  }

  searchbuslist(bus:Busses){
    console.log(bus.origin+" -"+bus.destination+"-"+bus.date)
    return this.http.post<Busses>(this.getbuslist,bus);

  }

  getbuslistinfo():Observable<Busses[]>{
    return this.http.get<Busses[]>(this.getbusinfolist);

  }

  helppkaro(xhelp:Helpp){
    console.log(xhelp.name+""+xhelp.phone);
    return this.http.post<Helpp>(this.gethelpp, xhelp);
   
  }

  saveseat(busseats:Busseats){
    console.log(busseats.name);
    return this.http.post<Busseats>(this.seatsurl,busseats)
   }

   getrecent():Observable<Busseats[]>{
    return this.http.get<Busseats[]>(this.getrecentbookurl);

   }
}
