import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChild('stdRegForm') stdRegForm !: NgForm;

  onSubmit(){
    if(this.stdRegForm.invalid){
      return this.stdRegForm.control.markAllAsTouched()
    }
    this.stdRegForm.resetForm();
  }
}
