import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count:number=0

  handleIncrment(){
    this.count=this.count+1
  }

  handleDecrement(){
    if (this.count > 0) {
    this.count = this.count - 1;
  }
  }
handleReset(){
  this.count=0
}

}
