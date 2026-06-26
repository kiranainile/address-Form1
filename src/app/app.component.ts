import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CoustomRegx } from './const/validators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  addressForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.addressForm = this.fb.group({

      shipping: this.fb.group({
        line1:([null, [Validators.required, Validators.minLength(5)]]),
        line2: [null],
        city: [null, Validators.required],
        state: [null, Validators.required],
        pincode: [null, [Validators.required, Validators.pattern(CoustomRegx.pattern)]],
        country: [null, Validators.required]
      }),

      sameAsBilling: [false],

      billing: this.fb.group({
        line1: [null, Validators.required],
        line2: [null],
        city: [null, Validators.required],
        state: [null, Validators.required],
        pincode: [null, Validators.required],
        country: [null, Validators.required]
      })

    });

    this.addressForm.get('sameAsBilling')?.valueChanges.subscribe((checked) => {

      const billing = this.addressForm.get('billing') as FormGroup;
      const shipping=this.addressForm.get('shipping')as FormGroup;

      if (checked) {

        billing.disable();
        
        billing.patchValue(shipping.value);

        Object.keys(billing.controls).forEach(key => {
          billing.get(key)?.clearValidators();
          billing.get(key)?.updateValueAndValidity();
        });

      } else {

        billing.enable();

        billing.get('line1')?.setValidators([Validators.required]);
        billing.get('city')?.setValidators([Validators.required]);
        billing.get('state')?.setValidators([Validators.required]);
        billing.get('pincode')?.setValidators([Validators.required]);
        billing.get('country')?.setValidators([Validators.required]);

        Object.keys(billing.controls).forEach(key => {
          billing.get(key)?.updateValueAndValidity();
        });

      }

    });

  }

  OnSubmit() {
    console.log(this.addressForm.value);
    console.log(this.addressForm.getRawValue());
  }
get shipping() {
  return this.addressForm.get('shipping') as FormGroup;
}


}