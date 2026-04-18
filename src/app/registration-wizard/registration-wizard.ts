import { Component, inject, OnInit } from '@angular/core'; // ← Añade OnInit
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidatorFn, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-registration-wizard',
  standalone: true,
  templateUrl: './registration-wizard.html',
  styleUrls: ['./registration-wizard.scss'],
  imports: [ReactiveFormsModule, CommonModule]
})
export class RegistrationWizardComponent implements OnInit { // ← Implementa OnInit
  private fb = inject(FormBuilder);
  
  // ✅ EXPONER environment para el template (solo lectura)
  protected readonly environment = environment;
  
  currentStep = 0;
  form!: FormGroup;

  private stepControls: string[][] = [
    ['fullName', 'email'],
    ['password', 'confirmPassword'],
    ['bio', 'terms']
  ];

  ngOnInit() {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(this.environment.wizard.passwordMinLength)]],
      confirmPassword: ['', Validators.required],
      bio: ['', Validators.maxLength(this.environment.wizard.bioMaxLength)],
      terms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator() });
  }

  private passwordMatchValidator(): ValidatorFn {
    return (group: AbstractControl): { [key: string]: boolean } | null => {
      const pass = group.get('password')?.value;
      const confirm = group.get('confirmPassword')?.value;
      return pass && confirm && pass !== confirm ? { mismatch: true } : null;
    };
  }

    isStepValid(step: number): boolean {
    const controls = this.stepControls[step];
    return controls.every(field => {
      const ctrl = this.form.get(field);
      return ctrl?.valid && ctrl?.touched;
    });
  }

  nextStep() {
    if (!this.isStepValid(this.currentStep)) {
      this.stepControls[this.currentStep].forEach(f => this.form.get(f)?.markAsTouched());
      return;
    }
    if (this.currentStep < 2) this.currentStep++;
  }

  prevStep() {
    if (this.currentStep > 0) this.currentStep--;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Formulario válido. Datos listos para envío:', this.form.value);
    }
  }
}