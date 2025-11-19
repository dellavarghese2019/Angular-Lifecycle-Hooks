import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-app-user-card',
  imports: [CommonModule],
  templateUrl: './app-user-card.component.html',
  styleUrl: './app-user-card.component.css'
})
export class AppUserCardComponent implements OnChanges, OnInit ,AfterViewInit, OnDestroy, DoCheck{

  @Input() name!:string;
  timer!:any;
  status = "Loading...";
  //runs first
  constructor(){
    console.log("component instance created")
  }
 //runs on every changes
  ngOnChanges(changes:SimpleChanges){
    console.log("name changed" , changes['name'])
    this.status = "Fetching latest status"
  }
  //runs only once
  ngOnInit(){
    console.log("component initialized")
    this.startsStatusUpdater();
  }
  //continuosly running
  startsStatusUpdater(){
    this.timer = setInterval(()=>{
      this.status = this.name + ' is online at ' + new Date().toLocaleTimeString();
    },2000)
  }
  //runs child html is ready
  ngAfterViewInit(){
    console.log("view fully loaded")
  }
 //runs when component is destroyed
  ngOnDestroy(){
    console.log("component destroyed")
    clearInterval(this.timer)
  }
  //useful for object mutations, while receiving object from parent
  ngDoCheck(){
    console.log("runs on change detection")
  }

}
